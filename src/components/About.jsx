import React from "react";

function About() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5">
              <h1 className="display-4 mb-4 text-primary">About Me</h1>
              <p className="lead text-muted">I am a passionate <strong>MERN Stack Developer</strong> focus on building clean, efficient, functional and user-centric web applications.</p>

              <hr className="my-4" />

              <h3>My Technical Stack</h3>

              <div className="d-flex flex-wrap gap-2 mt-3">
                <span className="badge bg-info text-dark p-2">MongoDB</span>
                <span className="badge bg-dark text-white p-2">Express.js</span>
                <span className="badge bg-primary p-2">React.js</span>
                <span className="badge bg-success p-2">Node.js</span>
                <span className="badge bg-secondary p-2">JavaScript (ES6+)</span>
                <span className="badge bg-warning text-dark p-2">Bootstrap 5</span>
              </div>

              <h3 className="mt-4">Current Goals</h3>
              <ul>
                <li>Developing Full Stack applications to cloud platforms.</li>
                <li>Optimizing React performance with vite and modern hooks.</li>
                <li>Preparing for Software Engineering roles as a Fresher.</li>
              </ul>

              <div className="mt-5">
                <button className="btn btn-outline-primary">Download Resume</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About;
