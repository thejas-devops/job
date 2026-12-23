
package com.jobportal.jobportal.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.jobportal.jobportal.entity.Application;
import com.jobportal.jobportal.entity.Job;
import com.jobportal.jobportal.repository.ApplicationRepository;
import com.jobportal.jobportal.repository.JobRepository;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    public Application applyForJob(Application application) {

        if (applicationRepository.existsByJobIdAndJobSeekerId(
                application.getJobId(),
                application.getJobSeekerId())) {
            throw new RuntimeException("You have already applied for this job!");
        }

        Job job = jobRepository.findById(application.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found!"));

        application.setStatus("PENDING");
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsBySeeker(Long jobSeekerId) {
        return applicationRepository.findByJobSeekerId(jobSeekerId);
    }

    public List<Application> getApplicationsByEmployer(Long employerId) {

        List<Job> jobs = jobRepository.findAll();
        List<Application> employerApplications = new ArrayList<>();

        for (Job job : jobs) {

            if (job.getEmployerId().equals(employerId)) {

                List<Application> applications =
                        applicationRepository.findByJobId(job.getId());

                employerApplications.addAll(applications);
            }
        }

        return employerApplications;
    }

    public Application updateApplicationStatus(Long id, String status) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found!"));

        if (!status.equals("APPROVED") && !status.equals("REJECTED")) {
            throw new RuntimeException("Invalid application status!");
        }

        application.setStatus(status);

        return applicationRepository.save(application);
    }
}
