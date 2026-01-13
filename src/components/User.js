import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const User = () => {
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    const storedRatings = JSON.parse(localStorage.getItem("ratings")) || [];
    setRatings(storedRatings);
  }, []);

  return (
    <div style={styles.container}>
      <h1>👤 User Dashboard</h1>
      <p>Welcome! Manage your rides and account.</p>

      {/* RIDES */}
      <div style={styles.card}>
        <h3>🚗 Rides</h3>
        <Link to="/ride" style={styles.link}>Book a Ride</Link>
        <br />
        <Link to="/user/trips" style={styles.link}>View Ride History</Link>
      </div>

      {/* RATINGS */}
      <div style={styles.card}>
        <h3>⭐ Ratings & Feedback</h3>

        {ratings.length === 0 && <p>No ratings submitted yet.</p>}

        {ratings.slice(-3).map((r, i) => (
          <div key={i} style={styles.ratingBox}>
            <p><strong>Driver:</strong> {r.driver}</p>
            <p><strong>Rating:</strong> {r.rating} ⭐</p>
            <p>{r.feedback || "No feedback given"}</p>
          </div>
        ))}
      </div>

      {/* PROFILE */}
      <div style={styles.card}>
        <h3>⚙ Profile</h3>
        <p>Profile update feature coming soon</p>
      </div>
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px"
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
    background: "#fff"
  },
  link: {
    textDecoration: "none",
    color: "#000",
    fontWeight: "600"
  },
  ratingBox: {
    borderTop: "1px solid #eee",
    paddingTop: "10px",
    marginTop: "10px"
  }
};

export default User;
