import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!form.email.includes("@")) {
      setError("Invalid email format");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    //  WORKING LOGIN (Backup Auth)
    if (
      form.email.trim() === "guru73@gmail.com" &&
      form.password.trim() === "guru@73"
    ) {
      const fakeToken = "dummy-token-123";

      if (form.remember) {
        localStorage.setItem("token", fakeToken);
      } else {
        sessionStorage.setItem("token", fakeToken);
      }

      navigate("/dashboard");
    } else {
      setError("Invalid login credentials");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Login</h3>

       
        {error && (
          <div className="alert alert-danger py-2">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
         
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

         
          <div className="form-check mb-3">
            <input
              type="checkbox"
              name="remember"
              className="form-check-input"
              checked={form.remember}
              onChange={handleChange}
            />
            <label className="form-check-label">
              Remember Me
            </label>
          </div>

         
          <button className="btn btn-primary w-100">
            Login
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-3 text-muted" style={{ fontSize: "12px" }}>
          <strong>Demo Credentials:</strong><br />
          guru73@gmail.com<br />
          guru@73
        </div>
      </div>
    </div>
  );
}

export default Login;