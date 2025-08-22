import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLoginSuccess }) => {
  const [swapped, setSwapped] = useState(false);

  // States for login/register
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loginError, setLoginError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState("");

  const handleSignInClick = (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginSuccess("");
    setSwapped((prev) => !prev);
  };
  console.log("➡ Sending login request:", loginUsername, loginPassword); // 👈 ADD THIS

  // Handle login submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginSuccess("");
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });

      // Read body safely even on non-2xx
      const text = await res.text();
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch { /* not JSON */ }

      if (!res.ok) {
        setLoginError(data.message || `HTTP ${res.status}`);
        return;
      }
      setLoginSuccess(data.message || "Login successful");
      if (data.success) {
        setLoginUsername("");
        setLoginPassword("");
        if (onLoginSuccess) onLoginSuccess(loginUsername);
      }
    } catch (err) {
      setLoginError(`Network/Server error: ${String(err)}`);
    }
  };

  // Handle register submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginSuccess("");

    if (loginPassword !== confirmPassword) {
      setLoginError("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setLoginSuccess(data.message);
      } else {
        setLoginError(data.message || "Registration failed");
      }
    } catch (err) {
      setLoginError("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className={`login-wrapper ${swapped ? "swapped" : ""}`}>
        {/* REGISTER FORM */}
        {swapped ? (
          <>
            <div className="login-right">
              <form className="login-form" onSubmit={handleRegisterSubmit}>
                <h2>CREATE ACCOUNT</h2>
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Username"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="password"
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                {loginError && <div style={{ color: "red", marginBottom: "12px" }}>{loginError}</div>}
                {loginSuccess && <div style={{ color: "green", marginBottom: "12px" }}>{loginSuccess}</div>}
                <div className="login-options">
                  <label>
                    <input type="checkbox" /> Remember
                  </label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <a href="#" className="forgot">
                      Forgot password?
                    </a>
                    <a href="#" className="forgot" onClick={handleSignInClick}>
                      Sign In
                    </a>
                  </div>
                </div>
                <button type="submit" className="login-btn">
                  REGISTER
                </button>
              </form>
            </div>
            <div className="login-left">
              <h1>Welcome To Our Website..!!</h1>
              <p>
                "Welcome to NP Fish Company — delivering fresh, quality seafood
                straight from the ocean to your plate."
              </p>
            </div>
          </>
        ) : (
          /* LOGIN FORM */
          <>
            <div className="login-left">
              <h1>Welcome Back...!!👋</h1>
              <p>
                "Welcome to NP Fish Company — delivering fresh, quality seafood
                straight from the ocean to your plate."
              </p>
            </div>
            <div className="login-right">
              <form className="login-form" onSubmit={handleLoginSubmit}>
                <h2>USER LOGIN</h2>
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Username"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="password"
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </div>
                {loginError && <div style={{ color: "red", marginBottom: "12px" }}>{loginError}</div>}
                {loginSuccess && <div style={{ color: "green", marginBottom: "12px" }}>{loginSuccess}</div>}
                <div className="login-options">
                  <label>
                    <input type="checkbox" /> Remember
                  </label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <a href="#" className="forgot">
                      Forgot password?
                    </a>
                    <a href="#" className="forgot" onClick={handleSignInClick}>
                      Sign Up
                    </a>
                  </div>
                </div>
                <button type="submit" className="login-btn">
                  LOGIN
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
