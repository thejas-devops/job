# Deploy JobConnect to AWS EKS

This guide deploys the React site and Spring Boot API to EKS. Amazon RDS for MySQL stores the data. The frontend is published through a Kubernetes `LoadBalancer` service, and Nginx forwards `/api` requests to the API inside the cluster.

## 1. Install tools and choose a region

Install and configure AWS CLI, Docker Desktop, `kubectl`, and `eksctl`. Make sure your AWS identity can create EKS, EC2, ECR, RDS, and IAM resources. Pick one AWS region and use it for all resources.

```powershell
aws configure
aws sts get-caller-identity
$env:AWS_REGION = "us-east-1"
$env:AWS_ACCOUNT_ID = aws sts get-caller-identity --query Account --output text
```

## 2. Plan the database

You will create a private RDS MySQL database after the EKS cluster, so both can use the same VPC. Choose a strong database username and password and keep them ready for step 4. Use database name `job_portal`.

## 3. Create an EKS cluster

For a simple start, create a cluster with managed nodes. This takes several minutes and creates billable AWS resources.

```powershell
eksctl create cluster --name jobconnect --region $env:AWS_REGION --nodegroup-name app-nodes --node-type t3.medium --nodes 2 --nodes-min 2 --nodes-max 3
aws eks update-kubeconfig --region $env:AWS_REGION --name jobconnect
kubectl get nodes
```

RDS must use the same VPC as this cluster so the database can accept connections from worker nodes.

## 4. Create the MySQL database

In the RDS console, create a private MySQL instance in the same VPC and region as the EKS cluster. Set database name `job_portal` and the username and password prepared in step 2. Allow inbound TCP 3306 only from the EKS worker node security group. Do not expose MySQL publicly. Copy the RDS endpoint; the connection URL format is `jdbc:mysql://RDS_ENDPOINT:3306/job_portal?useSSL=true&requireSSL=true`.

## 5. Create ECR repositories

```powershell
aws ecr create-repository --repository-name jobconnect-api --region $env:AWS_REGION
aws ecr create-repository --repository-name jobconnect-web --region $env:AWS_REGION
$env:ECR_REGISTRY = "$env:AWS_ACCOUNT_ID.dkr.ecr.$env:AWS_REGION.amazonaws.com"
aws ecr get-login-password --region $env:AWS_REGION | docker login --username AWS --password-stdin $env:ECR_REGISTRY
```

## 6. Build and push the application images

Run from the repository root. Replace `v1` with a new version tag on each release.

```powershell
docker build -t jobconnect-api:v1 .\backend
docker tag jobconnect-api:v1 "$env:ECR_REGISTRY/jobconnect-api:v1"
docker push "$env:ECR_REGISTRY/jobconnect-api:v1"
docker build -t jobconnect-web:v1 .\frontend
docker tag jobconnect-web:v1 "$env:ECR_REGISTRY/jobconnect-web:v1"
docker push "$env:ECR_REGISTRY/jobconnect-web:v1"
```

## 7. Set deployment values and DB credentials

Edit `deploy/k8s/jobconnect.yaml`. Replace `ACCOUNT_ID`, `REGION`, and `RDS_ENDPOINT` with your real values. Change both `:latest` image tags to `:v1`. Keep the frontend origin placeholder for now; you will update it after getting the frontend load balancer address.

Create the namespace and Kubernetes secret. Use the same database username and password configured in RDS.

```powershell
kubectl create namespace jobconnect
kubectl -n jobconnect create secret generic jobconnect-db --from-literal=username='YOUR_DB_USERNAME' --from-literal=password='YOUR_DB_PASSWORD'
```

## 8. Deploy the API and frontend

```powershell
kubectl apply -f .\deploy\k8s\jobconnect.yaml
kubectl -n jobconnect get pods
kubectl -n jobconnect get services --watch
```

Wait until both services have running pods and the `jobconnect-web` service receives an external hostname. Get it with:

```powershell
kubectl -n jobconnect get service jobconnect-web
```

## 9. Set the allowed frontend origin

Copy the external hostname from the `EXTERNAL-IP` column. In `deploy/k8s/jobconnect.yaml`, set `APP_CORS_ALLOWED_ORIGINS` to `http://` plus that hostname. Re-apply the manifest:

```powershell
kubectl apply -f .\deploy\k8s\jobconnect.yaml
```

Then open `http://YOUR_LOAD_BALANCER_HOSTNAME` in a browser. `/api` requests are routed from Nginx to the internal API service.

## 10. Check status and logs

```powershell
kubectl -n jobconnect get pods,services
kubectl -n jobconnect logs deployment/jobconnect-api
kubectl -n jobconnect logs deployment/jobconnect-web
```

If the API cannot connect to RDS, check that the endpoint and credentials are correct and that the RDS security group allows TCP 3306 from the EKS node security group. If a pod cannot pull an image, verify the ECR image path and that the EKS node role has ECR pull permissions.

## 11. Update a release

Build and push new tagged images as in step 6, update the image tags in `deploy/k8s/jobconnect.yaml`, then run:

```powershell
kubectl apply -f .\deploy\k8s\jobconnect.yaml
kubectl -n jobconnect rollout status deployment/jobconnect-api
kubectl -n jobconnect rollout status deployment/jobconnect-web
```

## Tear down development resources

Deleting the cluster does not necessarily delete RDS. Back up any data you need first. To remove the EKS cluster and its managed node group:

```powershell
eksctl delete cluster --name jobconnect --region $env:AWS_REGION
```

Delete the RDS instance and ECR repositories separately from the AWS console or CLI when you no longer need them.





