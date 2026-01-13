import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/* ---------------- DISTANCE MAP ---------------- */
const distanceMap = {
  "kalamassery-edappally": 6,
  "edappally-kalamassery": 6,
  "kalamassery-aluva": 12,
  "aluva-kalamassery": 12,
  "edappally-aluva": 15,
  "aluva-edappally": 15
};

/* ---------------- RIDE TYPES ---------------- */
const RIDE_TYPES = {
  go: {
    label: "RideX Go",
    rate: 15,
    image: "https://cdn-icons-png.flaticon.com/512/744/744465.png"
  },
  premium: {
    label: "RideX Premium",
    rate: 20,
    image: "https://cdn-icons-png.flaticon.com/512/741/741407.png"
  },
  xl: {
    label: "RideX XL",
    rate: 25,
    image: "https://cdn-icons-png.flaticon.com/512/741/741413.png"
  }
};

/* ---------------- DRIVERS ---------------- */
const drivers = [
  { id: 1, name: "Arun", available: true },
  { id: 2, name: "Rahul", available: true }
];

const normalize = (t = "") =>
  t.toLowerCase().trim().replace(/\s+/g, "");

const Ride = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = user?.loggedIn;

  const [pickup, setPickup] = useState(location.state?.pickup || "");
  const [drop, setDrop] = useState(location.state?.drop || "");
  const [rideType, setRideType] = useState("premium");
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [rideStatus, setRideStatus] = useState("idle"); // idle | booked | completed | cancelled
  const [canCancel, setCanCancel] = useState(false);
  const [timerId, setTimerId] = useState(null);

  const [lastTrip, setLastTrip] = useState(null);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  /* ---------------- SURGE ---------------- */
  const getSurgeMultiplier = () => {
    const h = new Date().getHours();
    return (h >= 8 && h <= 10) || (h >= 17 && h <= 20) ? 1.5 : 1;
  };

  const surge = getSurgeMultiplier();

  /* ---------------- DISTANCE ---------------- */
  const getDistance = () => {
    const key = `${normalize(pickup)}-${normalize(drop)}`;
    return distanceMap[key] || null;
  };

  /* ---------------- FARE ---------------- */
  const getFare = () => {
    const d = getDistance();
    if (!d) return 0;
    return Math.round(d * RIDE_TYPES[rideType].rate * surge);
  };

  /* ---------------- BOOK RIDE ---------------- */
  const bookRide = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const distance = getDistance();
    if (!pickup || !drop || !distance) {
      alert("Invalid pickup or drop");
      return;
    }

    const driver = drivers.find((d) => d.available);
    if (!driver) {
      alert("No drivers available");
      return;
    }

    const trip = {
      id: Date.now(),
      pickup,
      drop,
      driver: driver.name,
      rideType: RIDE_TYPES[rideType].label,
      distance,
      ratePerKm: RIDE_TYPES[rideType].rate,
      surge,
      fare: getFare(), // ✅ NUMBER
      paymentMethod,
      status: "Booked",
      date: new Date().toLocaleString()
    };

    const trips = JSON.parse(localStorage.getItem("trips")) || [];
    trips.push(trip);
    localStorage.setItem("trips", JSON.stringify(trips));

    setLastTrip(trip);
    setRideStatus("booked");
    setCanCancel(true);

    const t = setTimeout(() => {
      setCanCancel(false);
      setRideStatus("completed");
    }, 120000);

    setTimerId(t);
  };

  /* ---------------- CANCEL ---------------- */
  const cancelRide = () => {
    clearTimeout(timerId);
    setRideStatus("cancelled");
    setCanCancel(false);

    const trips = JSON.parse(localStorage.getItem("trips")) || [];
    localStorage.setItem(
      "trips",
      JSON.stringify(
        trips.map((t) =>
          t.id === lastTrip.id ? { ...t, status: "Cancelled" } : t
        )
      )
    );
  };

  /* ---------------- RATING ---------------- */
  const submitRating = () => {
    const ratings = JSON.parse(localStorage.getItem("ratings")) || [];
    ratings.push({
      tripId: lastTrip.id,
      driver: lastTrip.driver,
      rating,
      feedback,
      date: new Date().toLocaleString()
    });
    localStorage.setItem("ratings", JSON.stringify(ratings));
    alert("⭐ Thank you for your feedback!");
  };

  return (
    <div style={styles.container}>
      <h1>🚗 Book a Ride</h1>

      <input
        placeholder="Pickup location"
        value={pickup}
        disabled={!isLoggedIn}
        onClick={() => !isLoggedIn && navigate("/login")}
        onChange={(e) => setPickup(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Drop location"
        value={drop}
        disabled={!isLoggedIn}
        onClick={() => !isLoggedIn && navigate("/login")}
        onChange={(e) => setDrop(e.target.value)}
        style={styles.input}
      />

      <p>Distance: {getDistance() || "N/A"} km</p>

      {/* 🚘 RIDE TYPES */}
      <h3>Select Ride Type</h3>
      {Object.entries(RIDE_TYPES).map(([key, r]) => (
        <div
          key={key}
          style={{
            ...styles.rideCard,
            border: rideType === key ? "2px solid black" : "1px solid #ccc"
          }}
          onClick={() => setRideType(key)}
        >
          <img src={r.image} alt={r.label} style={styles.carImage} />
          <div>
            <strong>{r.label}</strong>
            <p>₹{r.rate}/km</p>
            {surge > 1 && <span style={styles.surge}>🚦 {surge}x Surge</span>}
          </div>
        </div>
      ))}

      <h3>Fare: ₹{getFare()}</h3>

      {/* 💳 PAYMENT */}
      <h3>Payment Method</h3>
      {["upi", "card", "wallet"].map((m) => (
        <label key={m} style={styles.radio}>
          <input
            type="radio"
            value={m}
            checked={paymentMethod === m}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          {m.toUpperCase()}
        </label>
      ))}

      {rideStatus === "idle" && (
        <button style={styles.button} onClick={bookRide}>
          Pay & Book Ride
        </button>
      )}

      {rideStatus === "booked" && canCancel && (
        <button style={{ ...styles.button, background: "red" }} onClick={cancelRide}>
          Cancel Ride (2 minutes)
        </button>
      )}

      {rideStatus === "completed" && (
        <div style={{ marginTop: 20 }}>
          <h3>⭐ Rate Your Driver</h3>

          <select value={rating} onChange={(e) => setRating(+e.target.value)}>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r}>{r} ⭐</option>
            ))}
          </select>

          <textarea
            placeholder="Write feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            style={{ width: "100%", marginTop: 10 }}
          />

          <button style={styles.button} onClick={submitRating}>
            Submit Rating
          </button>
        </div>
      )}

      {rideStatus === "cancelled" && (
        <h3 style={{ color: "red" }}>❌ Ride Cancelled</h3>
      )}
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  container: {
    maxWidth: 420,
    margin: "40px auto",
    padding: 25,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 15
  },
  rideCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    cursor: "pointer"
  },
  carImage: {
    width: 60
  },
  surge: {
    color: "red",
    fontWeight: "600"
  },
  radio: {
    display: "block",
    marginBottom: 6
  },
  button: {
    width: "100%",
    padding: 12,
    background: "black",
    color: "white",
    border: "none",
    borderRadius: 5,
    marginTop: 15,
    cursor: "pointer"
  }
};

export default Ride;
