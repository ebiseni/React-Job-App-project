import { useState } from "react";
import { JobList } from "./components/JobList";
import { jobData } from "./data/jobs";
import "./App.css";

function App() {
  const [allJobs] = useState(jobData);

  const [hasCheckedMore, setHasCheckedMore] = useState<boolean>(false);
  const handleCheckMore = () => {
    setHasCheckedMore(true);
  };

  const handleResetFeed = () => {
    setHasCheckedMore(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Explore Tech Jobs</h1>

        <div className="button-container">
          {!hasCheckedMore ? (
            <button onClick={handleCheckMore} className="btn btn-success">
              Check More Jobs
            </button>
          ) : (
            <button onClick={handleResetFeed} className="btn btn-secondary">
              Back to Available Jobs
            </button>
          )}
        </div>
      </header>

      <hr className="divider" />

      {/* Conditional rendering based on the state */}
      <JobList jobList={hasCheckedMore ? [] : allJobs} />
    </div>
  );
}

export default App;
