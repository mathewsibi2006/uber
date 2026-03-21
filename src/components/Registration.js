import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Registration = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    password: "",
    confirm: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/register", form);
      alert("Registered Successfully!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Registration Failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 500 }}>
      <h3>Create Account</h3>

      <form onSubmit={handleSubmit}>
        <input name="first" value={form.first} placeholder="First Name" className="form-control mb-2" onChange={handleChange} />
        <input name="last" value={form.last} placeholder="Last Name" className="form-control mb-2" onChange={handleChange} />
        <input name="email" value={form.email} placeholder="Email" className="form-control mb-2" onChange={handleChange} />
        <input name="phone" value={form.phone} placeholder="Phone" className="form-control mb-2" onChange={handleChange} />
        <input type="password" name="password" value={form.password} placeholder="Password" className="form-control mb-2" onChange={handleChange} />
        <input type="password" name="confirm" value={form.confirm} placeholder="Confirm Password" className="form-control mb-3" onChange={handleChange} />

        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
};

export default Registration;
