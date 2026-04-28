import { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Login Success: " + data.role);
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="main-container">

      <div className="left-panel">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
          alt="meeting room"
        />

        <div className="image-overlay"></div>

        <div className="overlay-content">
          <h1>Welcome Back</h1>
          <p>Reserve your conference hall quickly and manage meetings seamlessly.</p>

          <div className="features">
            <span>✓ Smart Booking</span>
            <span>✓ Real-time Availability</span>
            <span>✓ Easy Scheduling</span>
          </div>
        </div>
      </div>

      <div className="right-panel">
        <div className="login-card">

          <div className="logo-circle">🏢</div>

          <h2>Conference Hall Portal</h2>
          <p className="sub-text">Sign in to continue</p>

          <input
            type="text"
            placeholder="Email address"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <p className="bottom-text">Internal access for employees only</p>

        </div>
      </div>

    </div>
  );
}

export default Login;