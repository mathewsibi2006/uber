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
    alignItems: "center",
    padding: "16px 60px",
    backgroundColor: "black",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  left: { display: "flex", gap: "32px", alignItems: "center" },
  right: { display: "flex", gap: "20px", alignItems: "center" },
  logo: {
    color: "white",
    fontSize: "28px",
    fontWeight: "700",
    textDecoration: "none",
    letterSpacing: "-1px"
  },
  link: {
    color: "#e2e2e2",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "500",
    transition: "color 0.2s"
  },
  help: { color: "white", textDecoration: "none", fontSize: "15px" },
  admin: { color: "#00ffcc", fontWeight: "600", textDecoration: "none" },
  business: { color: "#ffd700", fontWeight: "600", textDecoration: "none" },
  user: { color: "#90cdf4", fontWeight: "600", textDecoration: "none" },
  loginBtn: {
    border: "none",
    background: "transparent",
    color: "white",
    padding: "8px 16px",
    fontSize: "15px",
    fontWeight: "500"
  },
  signupBtn: {
    background: "white",
    color: "black",
    border: "none",
    padding: "8px 20px",
    borderRadius: "30px",
    fontWeight: "600",
    fontSize: "15px"
  },
  logoutBtn: {
    background: "#ff4444",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    fontSize: "14px"
  }
};

export default Navbar;
