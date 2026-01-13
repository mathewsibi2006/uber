import { useEffect, useState } from "react";

const Admin = () => {
  const [drivers, setDrivers] = useState([]);
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    setDrivers(JSON.parse(localStorage.getItem("drivers")) || []);
    setRatings(JSON.parse(localStorage.getItem("ratings")) || []);
  }, []);

  /* ACCEPT */
  const acceptDriver = (id) => {
    const updated = drivers.map((d) =>
      d.id === id ? { ...d, status: "Approved" } : d
    );
    setDrivers(updated);
    localStorage.setItem("drivers", JSON.stringify(updated));
  };

  /* REJECT */
  const rejectDriver = (id) => {
    const updated = drivers.map((d) =>
      d.id === id ? { ...d, status: "Rejected" } : d
    );
    setDrivers(updated);
    localStorage.setItem("drivers", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🧑‍💼 Admin Dashboard</h1>

      {/* DRIVER REQUESTS */}
      <h2 style={{ marginTop: "30px" }}>🚗 Driver Requests</h2>

      {drivers.length === 0 && <p>No driver requests found</p>}

      {drivers.map((driver) => (
        <div key={driver.id} style={styles.card}>
          <p><strong>Name:</strong> {driver.name}</p>
          <p><strong>Phone:</strong> {driver.phone}</p>
          <p><strong>Vehicle:</strong> {driver.vehicleType}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span style={{
              color:
                driver.status === "Approved"
                  ? "green"
                  : driver.status === "Rejected"
                  ? "red"
                  : "orange"
            }}>
              {driver.status}
            </span>
          </p>

          {/* IMAGES */}
          <div style={styles.imageGrid}>
            {driver.userPhoto && <img src={driver.userPhoto} alt="Driver" style={styles.image} />}
            {driver.licensePhoto && <img src={driver.licensePhoto} alt="License" style={styles.image} />}
            {driver.vehiclePhoto && <img src={driver.vehiclePhoto} alt="Vehicle" style={styles.image} />}
          </div>

          {driver.status === "Pending" && (
            <div style={{ marginTop: "15px" }}>
              <button style={styles.accept} onClick={() => acceptDriver(driver.id)}>Accept</button>
              <button style={styles.reject} onClick={() => rejectDriver(driver.id)}>Reject</button>
            </div>
          )}
        </div>
      ))}

      {/* RATINGS */}
      <h2 style={{ marginTop: "40px" }}>⭐ Ratings & Feedback</h2>

      {ratings.length === 0 && <p>No ratings yet</p>}

      {ratings.map((r, i) => (
        <div key={i} style={styles.card}>
          <p><strong>Driver:</strong> {r.driver}</p>
          <p><strong>Rating:</strong> {r.rating} ⭐</p>
          <p>{r.feedback || "No feedback provided"}</p>
        </div>
      ))}
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
    background: "#fff"
  },
  imageGrid: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },
  image: {
    width: "120px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "6px",
    border: "1px solid #ddd"
  },
  accept: {
    background: "green",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "10px"
  },
  reject: {
    background: "red",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Admin;
