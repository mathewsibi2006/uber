import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      {/* LEFT */}
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>RideX</Link>
        <Link to="/ride" style={styles.link}>Ride</Link>
        <Link to="/drive" style={styles.link}>Drive</Link>
        <Link to="/business" style={styles.link}>Business</Link>
        <Link to="/about" style={styles.link}>About</Link>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <Link to="/help" style={styles.help}>Help</Link>

        {user?.loggedIn ? (
          <>
            {user.role === "admin" && <Link to="/admin" style={styles.admin}>Admin</Link>}
            {user.role === "business" && <Link to="/business" style={styles.business}>Business</Link>}
            {user.role === "user" && <Link to="/user" style={styles.user}>My Account</Link>}

            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <button style={styles.loginBtn} onClick={() => navigate("/login")}>Log in</button>
            <button style={styles.signupBtn} onClick={() => navigate("/register")}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "16px 40px",
    backgroundColor: "black"
  },
  left: { display: "flex", gap: "20px", alignItems: "center" },
  right: { display: "flex", gap: "12px", alignItems: "center" },
  logo: { color: "white", fontSize: "24px", fontWeight: "700", textDecoration: "none" },
  link: { color: "white", textDecoration: "none" },
  help: { color: "white", textDecoration: "none" },
  admin: { color: "#00ffcc", fontWeight: "600", textDecoration: "none" },
  business: { color: "#ffd700", fontWeight: "600", textDecoration: "none" },
  user: { color: "#90cdf4", fontWeight: "600", textDecoration: "none" },
  loginBtn: { border: "1px solid white", background: "transparent", color: "white", padding: "6px 14px" },
  signupBtn: { background: "white", border: "none", padding: "6px 14px", fontWeight: "600" },
  logoutBtn: { background: "red", color: "white", border: "none", padding: "6px 14px" }
};

export default Navbar;
