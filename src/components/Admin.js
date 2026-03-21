import { useEffect, useState } from "react";
import api from "../api/axios";

const Admin = () => {
  const [drivers, setDrivers] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/admin/driver-stats");
        setStats(res.data);
      } catch (err) {
        console.error("Stats Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();

    const storedDrivers = JSON.parse(localStorage.getItem("drivers")) || [];
    setDrivers(storedDrivers);
  }, []);

  /* ---------------- ACCEPT ---------------- */
  const acceptDriver = (id) => {
    const updated = drivers.map((d) =>
      d.id === id ? { ...d, status: "Approved" } : d
    );
    setDrivers(updated);
    localStorage.setItem("drivers", JSON.stringify(updated));
  };

  /* ---------------- REJECT ---------------- */
  const rejectDriver = (id) => {
    const updated = drivers.map((d) =>
      d.id === id ? { ...d, status: "Rejected" } : d
    );
    setDrivers(updated);
    localStorage.setItem("drivers", JSON.stringify(updated));
  };

  /* ---------------- REMOVE ---------------- */
  const removeDriver = (id) => {
    const confirmDelete = window.confirm(
      "⚠ Are you sure you want to permanently remove this driver?"
    );
    if (!confirmDelete) return;

    const updated = drivers.filter((d) => d.id !== id);
    setDrivers(updated);
    localStorage.setItem("drivers", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#f4f7f6", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1a1a1a', fontWeight: 800 }}>🧑‍💼 Admin Command Center</h1>
        <div style={{ padding: '8px 16px', background: '#fff', borderRadius: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', fontSize: '0.9rem' }}>
          System Status: <span style={{ color: '#05a35e', fontWeight: 'bold' }}>● Operational</span>
        </div>
      </div>

      {/* 📊 ANALYTICS SECTION */}
      <section style={{ marginBottom: '50px' }}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>📈 Driver Performance Analytics</h2>
        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
            {stats.map((driver, idx) => (
              <div key={idx} style={styles.statCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <h3 style={{ margin: 0 }}>{driver.name}</h3>
                  <span style={{ fontSize: '1.2rem' }}>⭐ {driver.avgRating}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                  <div style={styles.metric}>
                    <span style={styles.metricLabel}>Total Rides</span>
                    <span style={styles.metricValue}>{driver.totalRides}</span>
                  </div>
                  <div style={styles.metric}>
                    <span style={styles.metricLabel}>Total Earnings</span>
                    <span style={styles.metricValue}>₹{driver.totalEarnings}</span>
                  </div>
                  <div style={styles.metric}>
                    <span style={styles.metricLabel}>Cancellation</span>
                    <span style={{ ...styles.metricValue, color: driver.cancellationRate > 10 ? '#ff4d4d' : '#05a35e' }}>
                      {driver.cancellationRate}%
                    </span>
                  </div>
                  <div style={styles.metric}>
                    <span style={styles.metricLabel}>Performance</span>
                    <div style={styles.miniGraph}>
                      {driver.performanceData.map((val, i) => (
                        <div key={i} style={{
                          height: val === 100 ? '100%' : '20%',
                          width: '4px',
                          background: val === 100 ? '#276EF1' : '#eee',
                          borderRadius: '2px'
                        }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 🚗 DRIVER REQUESTS SECTION */}
      <section>
        <h2 style={{ marginBottom: "20px", color: '#333' }}>🚗 Driver Requests</h2>
        {drivers.length === 0 ? (
          <p>No driver requests found</p>
        ) : (
          drivers.map((driver) => (
            <div key={driver.id} style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p><strong>Name:</strong> {driver.name}</p>
                  <p><strong>Vehicle:</strong> {driver.vehicleType} ({driver.vehicleNumber})</p>
                  <p><strong>City:</strong> {driver.city}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    background: driver.status === "Approved" ? "#e6f4ea" : driver.status === "Rejected" ? "#fce8e6" : "#fef7e0",
                    color: driver.status === "Approved" ? "green" : driver.status === "Rejected" ? "red" : "orange"
                  }}>
                    {driver.status}
                  </span>
                </div>
              </div>

              <div style={styles.imageGrid}>
                {driver.userPhoto && <img src={driver.userPhoto} alt="User" style={styles.image} />}
                {driver.licensePhoto && <img src={driver.licensePhoto} alt="License" style={styles.image} />}
                {driver.vehiclePhoto && <img src={driver.vehiclePhoto} alt="Vehicle" style={styles.image} />}
              </div>

              <div style={{ marginTop: 20, display: 'flex', gap: '10px' }}>
                {driver.status === "Pending" && (
                  <>
                    <button style={styles.accept} onClick={() => acceptDriver(driver.id)}>Accept</button>
                    <button style={styles.reject} onClick={() => rejectDriver(driver.id)}>Reject</button>
                  </>
                )}
                <button style={styles.remove} onClick={() => removeDriver(driver.id)}>Remove</button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

const styles = {
  statCard: {
    background: '#fff',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    border: '1px solid #f0f0f0'
  },
  metric: {
    display: 'flex',
    flexDirection: 'column',
    background: '#f9f9f9',
    padding: '12px',
    borderRadius: '12px',
  },
  metricLabel: {
    fontSize: '0.7rem',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  metricValue: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: '4px'
  },
  miniGraph: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '3px',
    height: '24px',
    marginTop: '5px'
  },
  card: {
    border: "1px solid #f0f0f0",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "20px",
    background: "#fff",
    boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
  },
  imageGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
    gap: "10px",
    marginTop: "15px"
  },
  image: {
    width: "100%",
    height: "100px",
    objectFit: "cover",
    borderRadius: "8px",
    border: '1px solid #eee'
  },
  accept: {
    background: "#05a35e",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 'bold'
  },
  reject: {
    background: "#ea4335",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 'bold'
  },
  remove: {
    background: "#f1f3f4",
    color: "#5f6368",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 'bold'
  }
};

export default Admin;
