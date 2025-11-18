import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser && existingUser.email === email) {
      setMsg("User already exists. Please login.");
      return;
    }

    const newUser = {
      fullName,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(newUser));
    setMsg("Registration successful! Redirecting to login...");

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  return (
    <>
      <div className="row g-0 login-page">

        <div
          className="col-md-6 left-img d-none d-md-block"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
          }}
        >

         <h1 className=" d-flex align-items-center justify-content-center p-5 text-black"> Skill boost Academy</h1>

        </div>

        <div className="col-md-6 d-flex align-items-center justify-content-center p-5">
          <div className="login-card p-4 shadow-lg rounded-4">
            <h2 className="text-center mb-4 fw-bold">Create Account</h2>

            {msg && <p className="text-center text-success">{msg}</p>}

            <form onSubmit={handleRegister}>

              <div className="form-group mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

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
                Register
              </button>

              <p className="text-center mt-3 small">
                Already have an account?{" "}
                <Link to={"/login"}>Login</Link>
              </p>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
