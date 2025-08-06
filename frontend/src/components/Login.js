import React, { useState } from "react";
import axios from "../api"; // custom Axios instance with baseURL and token interceptor
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/login", { email, password });
      localStorage.setItem("token", res.data.access_token);
      setMessage("Login successful!");
      navigate("/"); // redirect to dashboard or student list
    } catch (err) {
      console.error(err);
      setMessage("Login failed. Check your credentials.");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary">Login</h2>
      <form onSubmit={handleLogin} className="p-4 shadow rounded bg-light">
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">Login</button>
        {message && <p className="mt-3 text-danger text-center">{message}</p>}
      </form>
    </div>
  );
};

export default Login;
