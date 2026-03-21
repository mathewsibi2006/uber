import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    try {
      const res = await api.post("/auth/login", { email, password });
      const user = { ...res.data, loggedIn: true };

      localStorage.setItem("user", JSON.stringify(user));

      const role = user.role || "user";
      navigate(role === "admin" ? "/admin" : role === "business" ? "/business" : "/user");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Login Failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleLogin}>
          <input
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <button className="btn btn-dark w-100">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
