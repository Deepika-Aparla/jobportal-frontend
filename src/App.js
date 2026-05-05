import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";

function App() {
  const [page, setPage] = useState("login");

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1 style={{ marginBottom: "20px" }}>Job Portal</h1>

      {/* ---------------- LOGIN ---------------- */}
      {page === "login" && (
        <>
          <Login onLogin={() => setPage("jobs")} />
          <p
            onClick={() => setPage("register")}
            style={{ cursor: "pointer", color: "blue" }}
          >
            New user? Register
          </p>
        </>
      )}

      {/* ---------------- REGISTER ---------------- */}
      {page === "register" && (
        <>
          <Register />
          <p
            onClick={() => setPage("login")}
            style={{ cursor: "pointer", color: "blue" }}
          >
            Already have account? Login
          </p>
        </>
      )}

      {/* ---------------- JOBS ---------------- */}
      {page === "jobs" && (
        <>
          <div style={{ marginBottom: "15px" }}>
            <button onClick={() => setPage("apps")} style={{ marginRight: "10px" }}>
              My Applications
            </button>

            <button onClick={logout} style={{ backgroundColor: "red", color: "white" }}>
              Logout
            </button>
          </div>

          <Jobs />
        </>
      )}

      {/* ---------------- MY APPLICATIONS ---------------- */}
      {page === "apps" && (
        <>
          <div style={{ marginBottom: "15px" }}>
            <button onClick={() => setPage("jobs")} style={{ marginRight: "10px" }}>
              Back to Jobs
            </button>

            <button onClick={logout} style={{ backgroundColor: "red", color: "white" }}>
              Logout
            </button>
          </div>

          <MyApplications />
        </>
      )}
    </div>
  );
}

export default App;