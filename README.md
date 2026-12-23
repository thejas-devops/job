# JobConnect – Full Stack Job Portal Application

JobConnect is a full-stack job portal application developed using **Java Spring Boot, React JS, and MySQL**.

The application provides separate functionalities for employers and job seekers. Employers can post and manage job opportunities, while job seekers can search for jobs, apply with a cover letter, save jobs, and track their applications.

## Technologies Used

### Frontend
- React JS
- HTML5
- CSS3
- JavaScript
- Vite
- React Router

### Backend
- Java
- Spring Boot
- Spring Data JPA
- REST API
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Eclipse IDE
- XAMPP
- Git and GitHub
- Postman

## Features

### Employer
- Employer Registration
- Employer Login
- Employer Dashboard
- Post New Jobs
- Manage Jobs
- Delete Jobs
- View Applications
- View Applicant Details
- Approve or Reject Applications

### Job Seeker
- Job Seeker Registration
- Job Seeker Login
- Job Seeker Dashboard
- Browse and Search Jobs
- View Job Details
- Apply for Jobs with Cover Letter
- View My Applications
- Save Jobs
- Remove Saved Jobs
- Update Profile

## Screenshots

### 1. Home Page
![Home Page](screenshots/home.png)

### 2. Find Jobs
![Find Jobs](screenshots/find-job.png)

### 3. Employer Registration
![Employer Registration](screenshots/employer-register.png)

### 4. Employer Login
![Employer Login](screenshots/employer-login.png)

### 5. Employer Dashboard
![Employer Dashboard](screenshots/employer-dashboard.png)

### 6. Add Job
![Add Job](screenshots/add-job.png)

### 7. Manage Jobs
![Manage Jobs](screenshots/manage-jobs.png)

### 8. View Applications
![View Applications](screenshots/view-applications.png)

### 9. Job Seeker Login
![Job Seeker Login](screenshots/jobseeker-login.png)

### 10. Job Seeker Dashboard
![Job Seeker Dashboard](screenshots/jobseeker-dashboard.png)

### 11. View Jobs
![View Jobs](screenshots/view-jobs.png)

### 12. My Applications
![My Applications](screenshots/my-applications.png)

### 13. Saved Jobs
![Saved Jobs](screenshots/saved-jobs.png)

### 14. Apply for Job
![Apply for Job](screenshots/apply-job.png)

### 15. Update Profile
![Update Profile](screenshots/update-profile.png)

## Project Structure

```text
jobconnect-full-stack-job-portal/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│
└── README.md
```

## How to Run the Project

### 1. Database Setup

1. Start Apache and MySQL using XAMPP.
2. Open phpMyAdmin.
3. Create a database named `job_portal`.

### 2. Run Backend

1. Open the `backend` folder in Eclipse IDE.
2. Configure the MySQL connection in `src/main/resources/application.properties`.
3. Run the Spring Boot application.

Backend URL: `http://localhost:8081`

### 3. Run Frontend

1. Open the `frontend` folder in Visual Studio Code.
2. Open the terminal.
3. Run the following commands:

```bash
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Project Objective

The objective of JobConnect is to develop a user-friendly job portal that connects employers and job seekers through a simple online platform.

It helps employers manage recruitment activities and enables job seekers to discover suitable career opportunities.

## Developed By

**Subiksha R**

Full Stack Development Project

GitHub: [subiksha-ravi](https://github.com/subiksha-ravi)

Project Repository: [JobConnect – Full Stack Job Portal](https://github.com/subiksha-ravi/jobconnect-full-stack-job-portal)

---

⭐ Thank you for visiting my JobConnect project!
