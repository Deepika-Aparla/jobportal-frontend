import React, { useState } from "react";
import API from "../api";

function Login({ onLogin }) {
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const res = await API.post("login/", data);
      localStorage.setItem("token", res.data.access);
      alert("Login successful");
      onLogin();
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "30px",
        width: "300px",
        margin: "50px auto",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        style={{ width: "100%", padding: "8px", margin: "10px 0" }}
        onChange={(e) =>
          setData({ ...data, username: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        style={{ width: "100%", padding: "8px", margin: "10px 0" }}
        onChange={(e) =>
          setData({ ...data, password: e.target.value })
        }
      />

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;