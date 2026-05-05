import React, { useEffect, useState } from "react";
import API from "../api";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [file, setFile] = useState(null);

  // Fetch jobs
  useEffect(() => {
    API.get("jobs/")
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Apply
  const applyJob = async () => {
    const token = localStorage.getItem("token");

    if (!selectedJob) {
      alert("Please select a job!");
      return;
    }

    if (!file) {
      alert("Please upload resume!");
      return;
    }

    const formData = new FormData();
    formData.append("job", selectedJob);
    formData.append("resume", file);

    try {
      await API.post("apply/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Application submitted!");
      setFile(null);
      setSelectedJob("");
    } catch (err) {
      console.log(err);
      alert("Error applying");
    }
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Submit Job Application</h2>

      {/* Job Dropdown */}
      <label><b>Job:</b></label>
      <select
        value={selectedJob}
        onChange={(e) => setSelectedJob(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "10px 0" }}
      >
        <option value="">Select Job</option>
        {jobs.map((job) => (
          <option key={job.id} value={job.id}>
            {job.title}
          </option>
        ))}
      </select>

      {/* Resume Upload */}
      <label><b>Resume:</b></label>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ margin: "10px 0" }}
      />

      {/* Submit */}
      <button
        onClick={applyJob}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Submit Application
      </button>
    </div>
  );
}

export default Jobs;