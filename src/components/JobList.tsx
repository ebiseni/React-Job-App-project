import React from "react";
import type { Job } from "../data/jobs";
import { JobCard } from "./JobCard";

interface JobListProps {
  jobList: Job[];
}
export const JobList: React.FC<JobListProps> = ({ jobList }) => {
  // Conditional Rendering the whole list of jobs
  if (jobList.length === 0) {
    return (
      <div className="empty-state">
        <p>No jobs available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="job-list-grid">
      {jobList.map((singleJob) => (
        <JobCard key={singleJob.id} Job={singleJob} />
      ))}
    </div>
  );
};
