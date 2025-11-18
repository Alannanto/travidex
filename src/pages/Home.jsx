import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    const userData = JSON.parse(localStorage.getItem("user"));

    if (loggedIn !== "true") {
      navigate("/login");
    } else {
      setUser(userData);
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-light bg-white px-4 shadow-sm">
        <span className="navbar-brand fw-bold fs-4">SkillBoost Academy</span>

        <div>
          <span className="me-3 fw-semibold">Hi, {user?.fullName} </span>
          <button className="btn btn-danger btn-sm px-4" onClick={logout}>
            Logout
          </button>
        </div>
      </nav>

      <div
        className="text-white d-flex align-items-center"
        style={{
          height: "60vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531482615713-2afd69097998')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container text-center">
          <h1 className="fw-bold display-5">Upgrade Your Skills</h1>
          <p className="lead mb-4">
            Learn industry-ready technologies with real-time projects and
            professional guidance.
          </p>
          <button className="btn btn-dark btn-lg px-4">Explore Courses</button>
        </div>
      </div>

      <div className="container py-5">
        <h3 className="fw-bold mb-4">Popular Courses</h3>

        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <img
                src="https://tse3.mm.bing.net/th/id/OIP.D7eEdmqAKE5v09S2DYlnJgHaEK?pid=Api&P=0&h=180"
                className="card-img-top"
                alt="MERN"
              />
              <div className="card-body">
                <h5 className="fw-bold">MERN Stack Development</h5>
                <p className="text-muted">
                  Become a full-stack developer: MongoDB, Express, React, Node.
                </p>
                <button className="btn btn-dark w-100">Start Learning</button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <img
                src="https://miro.medium.com/v2/resize:fit:1358/0*wuDgpMYQORGAmoi2"
                className="card-img-top"
                alt="UI UX"
              />
              <div className="card-body">
                <h5 className="fw-bold">UI/UX Design</h5>
                <p className="text-muted">
                  Learn Figma, wireframing, UX writing & design systems.
                </p>
                <button className="btn btn-dark w-100">Start Learning</button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <img
                src="https://www.ku.edu.bh/wp-content/uploads/2023/06/Python-e1687965207655.gif"
                className="card-img-top"
                alt="Python"
              />
              <div className="card-body">
                <h5 className="fw-bold">Python Full Stack</h5>
                <p className="text-muted">
                  Learn Django, APIs, SQL & backend development.

                </p>
                
                <button className="btn btn-dark w-100">Start Learning</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-dark text-white pt-4 pb-3">
        <div className="container">
          <div className="row">

            <div className="col-md-4">
              <h5 className="fw-bold">SkillBoost Academy</h5>
              <p className="text-white-50">
                Learn skills that make your future brighter.
              </p>
            </div>

            <div className="col-md-4">
              <h6 className="fw-semibold">Quick Links</h6>
              <ul className="list-unstyled text-white-50">
                <li>🏠 Dashboard</li>
                <li>📘 Courses</li>
                <li>📞 Contact</li>
              </ul>
            </div>

            <div className="col-md-4">
              <h6 className="fw-semibold">Follow Us</h6>
              <p className="text-white-50 mb-1">Instagram</p>
              <p className="text-white-50 mb-1">YouTube</p>
              <p className="text-white-50 mb-1">LinkedIn</p>
            </div>

          </div>

          <div className="text-center text-white-50 mt-3">
            © 2025 SkillBoost Academy. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
