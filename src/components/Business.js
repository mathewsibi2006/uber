import { useNavigate } from "react-router-dom";

const Business = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.loggedIn) {
      alert("Please login to continue");
      navigate("/login");
      return;
    }

    alert("🚀 Business dashboard coming soon!");
  };

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <div style={styles.icon}>🏢</div>
        <h1 style={styles.title}>RideX for Business</h1>
        <p style={styles.subtitle}>
          Manage rides for your employees with centralized billing and control.
        </p>

        <button style={styles.cta} onClick={handleGetStarted}>
          Get Started
        </button>
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <div style={styles.card}>
          <h3>💳 Centralized Billing</h3>
          <p>
            Pay for all employee rides in one place with a single invoice.
          </p>
        </div>

        <div style={styles.card}>
          <h3>📄 Monthly Invoices</h3>
          <p>
            Download detailed monthly reports for easy accounting.
          </p>
        </div>

        <div style={styles.card}>
          <h3>🛡 Travel Policy Control</h3>
          <p>
            Set ride limits, locations, and timings for employees.
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    padding: "60px 80px",
    background: "#f9fafb",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif"
  },
  hero: {
    maxWidth: "700px",
    margin: "0 auto",
    textAlign: "center",
    marginBottom: "60px"
  },
  icon: {
    fontSize: "60px",
    marginBottom: "10px"
  },
  title: {
    fontSize: "42px",
    fontWeight: "700",
    marginBottom: "15px"
  },
  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px"
  },
  cta: {
    padding: "14px 30px",
    background: "black",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "30px",
    maxWidth: "900px",
    margin: "0 auto"
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    textAlign: "center"
  }
};

export default Business;
