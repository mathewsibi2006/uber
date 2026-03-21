import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Business = () => {
  const navigate = useNavigate();
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div style={styles.page}>
      {/* ---------------- NAVIGATION TOGGLE ---------------- */}
      <div style={styles.navBar}>
        <div style={styles.navLogo}>RideX Business</div>
        <button
          style={showDashboard ? styles.activeNavBtn : styles.navBtn}
          onClick={() => setShowDashboard(!showDashboard)}
        >
          {showDashboard ? "Exit Dashboard" : "Go to Dashboard"}
        </button>
      </div>

      {!showDashboard ? (
        <>
          {/* ---------------- HERO ---------------- */}
          <section style={styles.hero}>
            <h1 style={styles.title}>🏢 RideX for Business</h1>
            <p style={styles.subtitle}>
              Smart corporate travel management for teams, startups & enterprises.
            </p>

            <button style={styles.primaryBtn} onClick={() => setShowDashboard(true)}>
              View Dashboard Demo
            </button>
          </section>

          {/* ---------------- FEATURES ---------------- */}
          <section style={styles.features}>
            <FeatureCard
              icon="💳"
              title="Centralized Billing"
              desc="All employee rides combined into one monthly invoice."
            />
            <FeatureCard
              icon="📊"
              title="Live Reports"
              desc="Track expenses and rides with real-time analytics."
            />
            <FeatureCard
              icon="🛡️"
              title="Policy Control"
              desc="Set limits, timings, locations & approval rules."
            />
            <FeatureCard
              icon="📍"
              title="Live Tracking"
              desc="Monitor employee trips and ensure safety."
            />
          </section>

          {/* ---------------- BENEFITS ---------------- */}
          <section style={styles.benefits}>
            <h2>Why companies choose RideX?</h2>
            <ul style={styles.list}>
              <li>✔ Save up to 30% travel cost</li>
              <li>✔ Dedicated business support</li>
              <li>✔ Employee ride scheduling</li>
              <li>✔ Secure payments</li>
              <li>✔ Easy reimbursements</li>
            </ul>
          </section>
        </>
      ) : (
        <AdvancedDashboard />
      )}

      {/* ---------------- CTA ---------------- */}
      {!showDashboard && (
        <section style={styles.cta}>
          <h2>Ready to simplify your company travel?</h2>
          <button style={styles.primaryBtn} onClick={() => navigate("/register")}>
            Create Business Account
          </button>
        </section>
      )}
    </div>
  );
};

/* =================================================
   ADVANCED DASHBOARD COMPONENT
================================================= */

const AdvancedDashboard = () => {
  return (
    <div style={styles.dashboardContainer}>
      <h2 style={styles.dashboardTitle}>Business Account Advanced Dashboard</h2>

      {/* ANALYTICS CARDS */}
      <div style={styles.analyticsGrid}>
        <div style={styles.analyticsCard}>
          <p style={styles.cardLabel}>Monthly Ride Analytics</p>
          <h3 style={styles.cardValue}>1,284</h3>
          <p style={styles.cardSub}>↑ 12% from last month</p>
        </div>
        <div style={styles.analyticsCard}>
          <p style={styles.cardLabel}>Total Spend (Monthly)</p>
          <h3 style={styles.cardValue}>₹84,200</h3>
          <p style={styles.cardSub}>₹7,200 under budget</p>
        </div>
        <div style={styles.analyticsCard}>
          <p style={styles.cardLabel}>Most Active Employee</p>
          <h3 style={styles.cardValue}>Rahul Sharma</h3>
          <p style={styles.cardSub}>42 rides / month</p>
        </div>
      </div>

      <div style={styles.dashboardMainGrid}>
        {/* SPEND GRAPH (Visual Simulation) */}
        <div style={styles.dashboardSection}>
          <h4>Total Spend Graph (Last 6 Months)</h4>
          <div style={styles.graphContainer}>
            <div style={{ ...styles.bar, height: '40%' }}><span style={styles.barLabel}>Sep</span></div>
            <div style={{ ...styles.bar, height: '60%' }}><span style={styles.barLabel}>Oct</span></div>
            <div style={{ ...styles.bar, height: '85%' }}><span style={styles.barLabel}>Nov</span></div>
            <div style={{ ...styles.bar, height: '70%' }}><span style={styles.barLabel}>Dec</span></div>
            <div style={{ ...styles.bar, height: '95%' }}><span style={styles.barLabel}>Jan</span></div>
            <div style={{ ...styles.bar, height: '80%', background: 'black' }}><span style={styles.barLabel}>Feb</span></div>
          </div>
        </div>

        {/* DEPARTMENT-WISE COST */}
        <div style={styles.dashboardSection}>
          <h4>Department-wise Cost Breakdown</h4>
          <div style={styles.deptList}>
            <div style={styles.deptItem}>
              <span>Engineering</span>
              <div style={styles.progressBase}><div style={{ ...styles.progressFill, width: '45%' }}></div></div>
              <span>₹38k</span>
            </div>
            <div style={styles.deptItem}>
              <span>Marketing</span>
              <div style={styles.progressBase}><div style={{ ...styles.progressFill, width: '25%' }}></div></div>
              <span>₹21k</span>
            </div>
            <div style={styles.deptItem}>
              <span>Sales</span>
              <div style={styles.progressBase}><div style={{ ...styles.progressFill, width: '20%' }}></div></div>
              <span>₹16k</span>
            </div>
            <div style={styles.deptItem}>
              <span>HR</span>
              <div style={styles.progressBase}><div style={{ ...styles.progressFill, width: '10%' }}></div></div>
              <span>₹9k</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =================================================
   COMPONENTS
================================================= */

const FeatureCard = ({ icon, title, desc }) => (
  <div style={styles.card}>
    <h3>{icon} {title}</h3>
    <p>{desc}</p>
  </div>
);

const PriceCard = ({ name, price, features, highlight }) => (
  <div
    style={{
      ...styles.priceCard,
      border: highlight ? "2px solid black" : "1px solid #ddd",
      transform: highlight ? "scale(1.05)" : "none"
    }}
  >
    <h3>{name}</h3>
    <h2 style={{ margin: "10px 0" }}>{price}</h2>

    {features.map((f, i) => (
      <p key={i}>✔ {f}</p>
    ))}
  </div>
);

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    paddingBottom: "80px",
    background: "#f9f9f9"
  },

  /* NAVBAR */
  navBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "white",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    zIndex: 10
  },
  navLogo: { fontSize: "20px", fontWeight: "bold" },
  navBtn: { padding: "8px 16px", border: "1px solid black", borderRadius: "20px", background: "none", cursor: "pointer", fontWeight: "600" },
  activeNavBtn: { padding: "8px 16px", border: "1px solid black", borderRadius: "20px", background: "black", color: "white", cursor: "pointer", fontWeight: "600" },

  /* HERO */
  hero: {
    textAlign: "center",
    padding: "80px 20px",
    background: "#f6f6f6"
  },
  title: {
    fontSize: "48px",
    fontWeight: "700"
  },
  subtitle: {
    fontSize: "18px",
    margin: "15px 0 25px"
  },

  primaryBtn: {
    padding: "14px 30px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  },

  /* FEATURES */
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
    padding: "60px 60px"
  },
  card: {
    padding: "25px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 0 12px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  /* BENEFITS */
  benefits: {
    padding: "60px",
    textAlign: "center",
    background: "#fafafa"
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: 20,
    fontSize: "16px",
    lineHeight: "30px"
  },

  /* DASHBOARD STYLES */
  dashboardContainer: {
    padding: "40px",
    maxWidth: "1100px",
    margin: "0 auto"
  },
  dashboardTitle: { marginBottom: "30px", fontSize: "28px" },
  analyticsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginBottom: "40px"
  },
  analyticsCard: {
    padding: "24px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
  },
  cardLabel: { fontSize: "14px", color: "#666", marginBottom: "8px" },
  cardValue: { fontSize: "24px", fontWeight: "bold", margin: "5px 0" },
  cardSub: { fontSize: "12px", color: "#276EF1" },

  dashboardMainGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "30px"
  },
  dashboardSection: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
  },

  graphContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: "200px",
    marginTop: "20px",
    paddingBottom: "30px",
    borderBottom: "1px solid #ddd"
  },
  bar: {
    width: "40px",
    background: "#276EF1",
    borderRadius: "4px 4px 0 0",
    position: "relative",
    transition: "all 0.3s ease"
  },
  barLabel: {
    position: "absolute",
    bottom: "-25px",
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: "12px",
    color: "#777"
  },

  deptList: { marginTop: "20px" },
  deptItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "15px",
    fontSize: "14px"
  },
  progressBase: {
    flex: 1,
    height: "8px",
    background: "#eee",
    borderRadius: "4px",
    margin: "0 15px",
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    background: "black"
  },

  /* CTA */
  cta: {
    textAlign: "center",
    padding: "60px",
    background: "#f6f6f6"
  }
};

export default Business;
