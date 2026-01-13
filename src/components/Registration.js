import React from "react";

const Registration = () => {
  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h3 className="mb-4 text-center">Create Account</h3>

      <form>
        {/* First Name / Last Name */}
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">First Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="John"
              required
            />
          </div>

          <div className="col">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Doe"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="email@example.com"
            required
          />
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            className="form-control"
            placeholder="9876543210"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" required />
        </div>

        {/* Confirm Password */}
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input type="password" className="form-control" required />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
      </form>
    </div>
  );
};

export default Registration;
