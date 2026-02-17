import React, { useState } from "react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="col-md-6 col-lg-5">
        <div className="card p-5 shadow-lg">

          {/* Logo / Title */}
          <div className="text-center mb-3">
            <h2 className="fw-bold">Gymove</h2>
          </div>

          <h4 className="text-center mb-4">Sign up your account</h4>

          {/* Form */}
          <form>
            <div className="mb-3">
              <label className="form-label">
                <strong>Username</strong>
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="username"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                <strong>Email</strong>
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="hello@example.com"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                <strong>Password</strong>
              </label>

              <div className="position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg"
                  placeholder="Enter your password"
                />

                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer"
                  }}
                >
                  {showPassword ? "🙈" : "👁"}
                </span>
              </div>
            </div>

            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
              >
                Sign me up
              </button>
            </div>
          </form>

          <div className="mt-3 text-center">
            <p>
              Already have an account?{" "}
              <a href="/login" className="text-primary">
                Sign in
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
