import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setMsg("No user found. Please register first!");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      setMsg("Login Successful! Redirecting...");
      localStorage.setItem("loggedIn", "true");
      setTimeout(() => navigate("/home"), 1000);
    } else {
      setMsg("Incorrect Email or Password");
    }
  };

  return (
    <>
      <div className="row g-0 login-page">

        <div
          className="col-md-6 left-img d-none d-md-block"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
          }}
        >

          <h1 className=" d-flex align-items-center justify-content-center p-5 text-white">welcome to <br /> Skill boost Academy</h1>
        </div>

        <div className="col-md-6 d-flex align-items-center justify-content-center p-5">
          <div className="login-card p-4 shadow-lg rounded-4">
            <h2 className="text-center mb-4 fw-bold">Welcome Back</h2>

            {msg && <p className="text-center text-danger">{msg}</p>}

            <form onSubmit={handleLogin}>
              <div className="form-group mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-dark w-100 btn-lg mt-2 rounded-3"
              >
                Login
              </button>

              <p className="text-center mt-3 small">
                Don’t have an account? <Link to="/register">Register</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
