import React, { useEffect, useState } from "react";
import API from "../api";

function MyApplications() {
  const [apps, setApps] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch applications
  const fetchApps = () => {
    API.get("my-apps/", {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => setApps(res.data));
  };

  useEffect(() => {
    fetchApps();
  }, []);

  // Update resume
  const updateResume = async (id, file) => {
    const formData = new FormData();
    formData.append("resume", file);

    await API.put(`edit-resume/${id}/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    alert("Resume updated!");
    fetchApps(); // 🔥 refresh list
  };

  return (
    <div style={{ width: "600px", margin: "30px auto" }}>
      <h2>My Applications</h2>

      {apps.map((app) => (
        <div
          key={app.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px",
            borderRadius: "10px",
          }}
        >
          <p><b>Job:</b> {app.job}</p>
          <p><b>Status:</b> {app.status}</p>

          {/* ✅ VIEW RESUME */}
          {app.resume && (
            <p>
              <a
                href={`http://127.0.0.1:8000${app.resume}`}
                target="_blank"
                rel="noreferrer"
              >
                View Resume
              </a>
            </p>
          )}

          {/* ✅ EDIT ONLY IF SUBMITTED */}
          {app.status === "Submitted" ? (
            <>
              <input
                type="file"
                onChange={(e) =>
                  updateResume(app.id, e.target.files[0])
                }
              />
              <p style={{ color: "green" }}>
                You can update resume
              </p>
            </>
          ) : (
            <p style={{ color: "red" }}>
              Editing locked
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default MyApplications;