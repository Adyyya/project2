import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ onLoginSuccess }) => {
  const [swapped, setSwapped] = useState(false);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState("");
  
  const navigate = useNavigate();

  const handleSignInClick = (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginSuccess("");
    setSwapped((prev) => !prev);
  };

  // LOGIN SUBMIT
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

      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        setLoginError("Failed to parse response");
        return;
      }

      if (!res.ok) {
        setLoginError(data.message || `HTTP ${res.status}`);
        return;
      }

      setLoginSuccess(data.message || "Login successful");
      if (data.success) {
        setLoginUsername("");
        setLoginPassword("");
        if (onLoginSuccess) onLoginSuccess(loginUsername);
        
        // Redirect to home page after successful login
        navigate("/");
      }
    } catch (err) {
      setLoginError(`Network/Server error: ${String(err)}`);
    }
  };

  // REGISTER SUBMIT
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
    } catch {
      setLoginError("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* REGISTER FORM */}
        {swapped ? (
          <>
            <div className="login-left">
              <h1>Join Our Community 🎉</h1>
              <p>Create your account and enjoy fresh seafood delivered to your doorstep.</p>
            </div>
            <div className="login-right">
              <form className="login-form" onSubmit={handleRegisterSubmit}>
                <h2>Create Account</h2>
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
                {loginError && <div style={{ color: "red" }}>{loginError}</div>}
                {loginSuccess && <div style={{ color: "green" }}>{loginSuccess}</div>}
                <div className="login-options">
                  <label><input type="checkbox" /> Remember</label>
                  <a href="#" className="forgot" onClick={handleSignInClick}>Sign In</a>
                </div>
                <button type="submit" className="login-btn">Register</button>
              </form>
            </div>
          </>
        ) : (
          /* LOGIN FORM */
          <>
            <div className="login-left">
              <h1>Welcome Back 👋</h1>
              <p>Login to NP Fish Company — delivering fresh, quality seafood straight from the ocean to your plate.</p>
            </div>
            <div className="login-right">
              <form className="login-form" onSubmit={handleLoginSubmit}>
                <h2>User Login</h2>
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
                {loginError && <div style={{ color: "red" }}>{loginError}</div>}
                {loginSuccess && <div style={{ color: "green" }}>{loginSuccess}</div>}
                <div className="login-options">
                  <label><input type="checkbox" /> Remember</label>
                  <div>
                    <a href="#" className="forgot">Forgot password?</a> |{" "}
                    <a href="#" className="forgot" onClick={handleSignInClick}>Sign Up</a>
                  </div>
                </div>
                <button type="submit" className="login-btn">Login</button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
