import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // 🔐 ROLE LOGIC
    let role = "user";
    if (email === "admin@gmail.com") role = "admin";
    else if (email === "business@gmail.com") role = "business";

    // ✅ SAVE LOGIN STATE
    localStorage.setItem(
      "user",
      JSON.stringify({ email, role, loggedIn: true })
    );

    // 🚀 REDIRECT
    if (role === "admin") navigate("/admin");
    else if (role === "business") navigate("/business");
    else navigate("/user");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
