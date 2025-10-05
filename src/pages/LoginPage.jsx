import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!username.trim()) errs.username = "Username is required";
    if (!password) errs.password = "Password is required";
    else if (password.length < 8)
      errs.password = "Password must be at least 8 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = login({ username, password });
    if (result.success) {
      navigate("/");
    } else {
      setErrors({ ...errors, general: result.message });
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-form-box">
        <h2>Login</h2>

        {errors.general && (
          <p className="error-message" style={{ textAlign: "center" }}>
            {errors.general}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="floating-input">
            <input
              id="username"
              type="text"
              placeholder=" "
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={errors.username || errors.general ? "error-input" : ""}
              required
            />
            <label htmlFor="username">Username</label>
          </div>
          {errors.username && (
            <p className="error-message">{errors.username}</p>
          )}

          <div className="floating-input">
            <input
              id="password"
              type={showPwd ? "text" : "password"}
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password || errors.general ? "error-input" : ""}
              required
            />
            <label htmlFor="password">Password</label>
          </div>
          {errors.password && (
            <p className="error-message">{errors.password}</p>
          )}

          <div className="checkbox-container">
            <label>
              <input
                type="checkbox"
                checked={showPwd}
                onChange={() => setShowPwd(!showPwd)}
              />{" "}
              Show Password
            </label>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="auth-page-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
