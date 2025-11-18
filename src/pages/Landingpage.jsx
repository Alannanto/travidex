import React from "react";
const Landingpage = () => {
  return (
    <>
      <div className="home-section d-flex align-items-center text-center text-white">

        <div className="container">
        <h1 className="display-4 fw-bold mb-3">Skill boost Academy</h1>
          <h3 className=" fw-bold mb-3">
            Learn the Skills of the Future
          </h3>

          <p className="lead mb-4">
            Join our professional training program designed to help beginners
            and students master modern technologies.  
            Gain practical skills, real-world knowledge, and build projects that
            make your resume stand out.
          </p>

          <h4 className="fw-semibold mb-4">Courses We Offer</h4>

          <div className="row justify-content-center mb-4">
            <div className="col-md-3 mb-3">
              <div className="card bg-dark text-white p-3">
                <h5>MERN Stack Development</h5>
                <p>React, Node, Express, MongoDB</p>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-dark text-white p-3">
                <h5>UI/UX Design</h5>
                <p>Figma, Wireframing, Prototyping</p>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-dark text-white p-3">
                <h5>Python Full Stack</h5>
                <p>Django, REST APIs, SQL</p>
              </div>
            </div>
          </div>

          <p className="lead mb-5">
            Start your learning journey today and build your career with
            expert-led training and industry-focused curriculum.
          </p>

          <div className="d-flex justify-content-center gap-3">
            <a href="/register" className="btn btn-light btn-lg px-4">
              Enroll Now
            </a>

            <a href="/login" className="btn btn-outline-light btn-lg px-4">
              Student Login
            </a>
          </div>
        </div>

      </div>
    </>
  );
};

export default Landingpage;
