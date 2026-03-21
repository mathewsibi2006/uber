import { useEffect, useState } from "react";
import api from "../api/axios";

const UserTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user")) || {};
        const uid = user.id || user._id;
        if (uid) {
          console.log("🔍 Fetching trips for user:", uid);
          const res = await api.get(`/trip/user/${uid}`);
          console.log("📜 Trips received:", res.data);
          setTrips(res.data);
        }
      } catch (err) {
        console.error("Fetch Trips Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  if (loading) return <h3 style={{ padding: 30 }}>Loading your trips...</h3>;

  if (!trips.length)
    return <h3 style={{ padding: 30 }}>No trips yet</h3>;

  return (
    <div style={{ padding: 30, backgroundColor: "#f4f7f6", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px" }}>📜 Your Trip History</h2>

      <div style={{ display: "grid", gap: "15px" }}>
        {trips.map((t) => (
          <div key={t._id} style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ margin: 0, fontSize: "1.1rem" }}><b>{t.pickup} → {t.drop}</b></p>
              <span style={{
                padding: "4px 10px",
                borderRadius: "12px",
                fontSize: "0.8rem",
                fontWeight: "bold",
                background: t.status === "completed" ? "#e6f4ea" : t.status === "cancelled" ? "#fce8e6" : "#fef7e0",
                color: t.status === "completed" ? "green" : t.status === "cancelled" ? "red" : "orange"
              }}>
                {t.status.toUpperCase()}
              </span>
            </div>
            <div style={{ marginTop: "10px", color: "#666", fontSize: "0.9rem" }}>
              <p style={{ margin: "2px 0" }}>🚗 Driver: <b>{t.driver}</b></p>
              <p style={{ margin: "2px 0" }}>💰 Fare: <b>₹{t.fare}</b></p>
              <p style={{ margin: "2px 0" }}>📏 Distance: <b>{t.distance} km</b></p>
              <p style={{ margin: "2px 0" }}>📅 Date: {t.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #f0f0f0",
    padding: "20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  }
};

export default UserTrips;
