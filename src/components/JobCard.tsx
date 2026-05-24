import { useState } from "react";
import type { Job } from "../data/jobs";

interface JobCardProps {
  Job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ Job }) => {
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const handleToggle = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="job-card">
      <h3 className="job-title">{Job.title}</h3>
      <p className="job-company">{Job.company}</p>

      {/* CONDITIONAL RENDERING */}
      {showDetails && (
        <div className="job-details-pane">
          <p className="detail-item">
            {" "}
            <strong>Location:</strong> {Job.location}
          </p>
          <p className="detail-item">
            <strong>Salary:</strong> {Job.salary}
          </p>
        </div>
      )}
      <button className="btn-toggle" onClick={handleToggle}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>
    </div>
  );
};
