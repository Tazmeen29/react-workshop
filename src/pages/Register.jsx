import React from "react";

function Register() {
  return (
    <div className="container-fluid vh-100 d-flex align-items-center">
      <div className="row w-100 shadow rounded overflow-hidden">
        
        {/* Left side - Register Form */}
        <div className="col-md-6 d-flex flex-column justify-content-center p-5 bg-light">
          <h2 className="mb-4 text-center">Create Your Account</h2>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your full name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Create a password"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                placeholder="Re-enter your password"
              />
            </div>

            <button type="submit" className="btn btn-dark w-100">
              Register
            </button>
          </form>

          <p className="mt-3 text-center">
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>

        {/* Right side - Image */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="/imgs/login.png"
            alt="Register"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Register;
