
package com.jobportal.jobportal.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.jobportal.entity.Application;
import com.jobportal.jobportal.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/apply")
    public Application applyForJob(@RequestBody Application application) {
        return applicationService.applyForJob(application);
    }

    @GetMapping("/seeker/{jobSeekerId}")
    public List<Application> getApplicationsBySeeker(
            @PathVariable Long jobSeekerId) {

        return applicationService.getApplicationsBySeeker(jobSeekerId);
    }

    @GetMapping("/employer/{employerId}")
    public List<Application> getApplicationsByEmployer(
            @PathVariable Long employerId) {

        return applicationService.getApplicationsByEmployer(employerId);
    }

    @PutMapping("/status/{id}")
    public Application updateApplicationStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        return applicationService.updateApplicationStatus(
                id,
                request.get("status")
        );
    }
}
