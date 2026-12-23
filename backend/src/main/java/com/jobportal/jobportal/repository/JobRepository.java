
package com.jobportal.jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobportal.jobportal.entity.Job;

public interface JobRepository extends JpaRepository<Job, Long> {

}
