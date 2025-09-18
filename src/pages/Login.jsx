import React from "react";

function Login() {
  return (
    <div className="container-fluid vh-100 d-flex align-items-center">
      <div className="row w-100 shadow rounded overflow-hidden">
        
        {/* Left side - Login Form */}
        <div className="col-md-6 d-flex flex-column justify-content-center p-5 bg-light">
          <h2 className="mb-4 text-center">Login </h2>
          <form>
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
                placeholder="Enter your password"
              />
            </div>

            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember me
              </label>
            </div>

            <button type="submit" className="btn btn-dark w-100">
              Login
            </button>
          </form>

          <p className="mt-3 text-center">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>

        {/* Right side - Image */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="/imgs/login1.png"
            alt="Login"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
