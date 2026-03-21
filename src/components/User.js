import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

const User = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user")) || {};
        const uid = user.id || user._id;
        if (uid) {
          console.log("🔍 Fetching ratings for user:", uid);
          const res = await api.get(`/rating/user/${uid}`);
          console.log("📊 Ratings received:", res.data);
          setRatings(res.data);
        }
      } catch (err) {
        console.error("Fetch Ratings Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, []);

  return (
    <div style={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {localStorage.getItem("user") && JSON.parse(localStorage.getItem("user")).profilePicture ? (
            <img
              src={JSON.parse(localStorage.getItem("user")).profilePicture}
              alt="Profile"
              style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #276EF1' }}
            />
          ) : (
            <span style={{ fontSize: '2.5rem' }}>👤</span>
          )}
          <h1 style={{ color: '#1a1a1a', fontWeight: 800, margin: 0 }}>User Dashboard</h1>
        </div>
        <div style={{ padding: '8px 16px', background: '#fff', borderRadius: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', fontSize: '0.9rem' }}>
          Welcome back!
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* RIDES CARD */}
        <div style={styles.card}>
          <h3 style={{ marginTop: 0 }}>🚗 Your Rides</h3>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Ready for a new journey? Book a ride now or check your history.</p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <Link to="/ride" style={styles.btnPrimary}>Book a Ride</Link>
            <Link to="/user/trips" style={styles.btnSecondary}>History</Link>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div style={styles.card}>
          <h3 style={{ marginTop: 0 }}>⚙ Profile Settings</h3>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Manage your personal details, saved places, and security.</p>
          <Link to="/user/profile" style={{ ...styles.btnSecondary, marginTop: '20px', display: 'block' }}>
            Edit Profile
          </Link>
        </div>
      </div>

      {/* RATINGS & FEEDBACK */}
      <div style={{ ...styles.card, marginTop: '20px' }}>
        <h3 style={{ marginTop: 0 }}>⭐ Your Ratings & Feedback</h3>

        {loading ? (
          <p>Loading your feedback...</p>
        ) : ratings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '12px', border: '1px dashed #ccc' }}>
            <p style={{ color: '#888', margin: 0 }}>No ratings found in the database for your account yet.</p>
            <p style={{ fontSize: '0.8rem', color: '#aaa', marginTop: '5px' }}>Try completing a ride and leaving feedback!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
            {ratings.slice(0, 10).map((r, i) => (
              <div key={i} style={styles.ratingBox}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 'bold' }}>{r.driver}</span>
                  <span style={{ color: '#f3b431' }}>{"⭐".repeat(r.rating)}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#555', margin: '8px 0' }}>"{r.feedback || "Good service"}"</p>
                <div style={{ fontSize: '0.75rem', color: '#999' }}>{r.date}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: '#f4f7f6',
    minHeight: '100vh'
  },
  card: {
    background: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    border: '1px solid #f0f0f0'
  },
  btnPrimary: {
    padding: '10px 20px',
    background: '#276EF1',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.9rem'
  },
  btnSecondary: {
    padding: '10px 20px',
    background: '#f1f3f4',
    color: '#5f6368',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    border: 'none',
    textAlign: 'center'
  },
  ratingBox: {
    background: '#f9f9f9',
    padding: '15px',
    borderRadius: '12px',
    border: '1px solid #eee'
  }
};

export default User;
