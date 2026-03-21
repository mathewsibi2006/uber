import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MapComponent from "./MapComponent";


/* ---------------- RIDE TYPES ---------------- */
const RIDE_TYPES = {
  go: {
    label: "RideX Go",
    rate: 18,
    image: "https://cdn-icons-png.flaticon.com/512/744/744465.png"
  },
  premium: {
    label: "RideX Premium",
    rate: 24,
    image: "https://cdn-icons-png.flaticon.com/512/741/741407.png"
  },
  xl: {
    label: "RideX XL",
    rate: 30,
    image: "https://cdn-icons-png.flaticon.com/512/741/741413.png"
  }
};

/* ---------------- DRIVERS ---------------- */
const drivers = [
  { id: 1, name: "Arun", available: true },
  { id: 2, name: "Rahul", available: true }
];

const RIDE_MOODS = [
  { id: "silent", label: "Silent Ride", icon: "🤫" },
  { id: "chatty", label: "Chatty Ride", icon: "💬" },
  { id: "music", label: "Music On", icon: "🎵" },
  { id: "ac", label: "AC High", icon: "❄" },
  { id: "fast", label: "Fast Route", icon: "🚀" },
  { id: "eco", label: "Eco Route", icon: "🌿" }
];

/* ================= COMPONENT ================= */

const Ride = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = user?.loggedIn;

  const [pickup, setPickup] = useState(location.state?.pickup || "");
  const [drop, setDrop] = useState(location.state?.drop || "");
  const [distance, setDistance] = useState(location.state?.distance || 0);
  const [coords, setCoords] = useState(location.state?.coords || { pickup: null, drop: null, stops: [] });

  // Convert stops from simple names to objects if they came from Home.js
  const initialStops = (location.state?.stops || []).map((s, i) => ({
    id: Date.now() + i,
    name: s,
    coords: location.state?.coords?.stops?.[i] || null
  }));
  const [stops, setStops] = useState(initialStops);

  const [rideType, setRideType] = useState("premium");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [selectedMoods, setSelectedMoods] = useState([]);

  const [activeInput, setActiveInput] = useState(null); // 'pickup', 'drop', or stop id
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);


  /* 🔍 SEARCH HANDLER */
  const handleSearch = async (val, type, stopId = null) => {
    setActiveInput(stopId || type);

    if (type === 'pickup') setPickup(val);
    else if (type === 'drop') setDrop(val);
    else if (type === 'stop') {
      setStops(prev => prev.map(s => s.id === stopId ? { ...s, name: val } : s));
    }

    if (val.length < 3) {
      setResults([]);
      return;
    }

    try {
      const res = await api.get(`/map/search?q=${val}`);
      setResults(res.data);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const selectLocation = (item) => {
    setLoading(true);
    const latlng = [parseFloat(item.lat), parseFloat(item.lon)];
    const name = item.display_name.split(',')[0] + ", " + (item.display_name.split(',')[1] || "");

    if (activeInput === 'pickup') {
      setPickup(name);
      setCoords(prev => ({ ...prev, pickup: latlng }));
    } else if (activeInput === 'drop') {
      setDrop(name);
      setCoords(prev => ({ ...prev, drop: latlng }));
    } else {
      const stopId = activeInput;
      setStops(prev => prev.map(s => s.id === stopId ? { ...s, name: name, coords: latlng } : s));
      setCoords(prev => {
        const updatedStops = stops.map(s => s.id === stopId ? latlng : s.coords);
        return { ...prev, stops: updatedStops.filter(c => c) };
      });
    }

    setResults([]);
    setActiveInput(null);
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const latlng = [latitude, longitude];

      try {
        const res = await api.get(`/map/reverse?lat=${latitude}&lon=${longitude}`);
        const data = res.data;
        const name = data.display_name.split(',')[0] + ", " + (data.display_name.split(',')[1] || "");

        setPickup(name);
        setCoords(prev => ({ ...prev, pickup: latlng }));
      } catch (err) {
        setPickup("Current Location");
        setCoords(prev => ({ ...prev, pickup: latlng }));
      } finally {
        setLoading(false);
      }
    }, (err) => {
      alert("Permission denied");
      setLoading(false);
    });
  };

  const addStop = () => {
    if (stops.length >= 3) return;
    setStops([...stops, { id: Date.now(), name: "", coords: null }]);
  };

  const removeStop = (id) => {
    const updatedStops = stops.filter(s => s.id !== id);
    setStops(updatedStops);
    setCoords(prev => ({
      ...prev,
      stops: updatedStops.map(s => s.coords).filter(c => c)
    }));
  };


  /* ================= SURGE PRICING ================= */
  const getSurgeMultiplier = () => {
    const h = new Date().getHours();
    return (h >= 8 && h <= 10) || (h >= 17 && h <= 20) ? 1.5 : 1;
  };

  const surge = getSurgeMultiplier();

  /* ================= DISTANCE ================= */
  const getDistance = () => distance || 0;

  /* ================= ETA CALCULATION ================= */
  const AVG_SPEED = surge > 1 ? 20 : 35;

  const getTravelMinutes = () => {
    const d = getDistance();
    if (!d) return 0;
    return Math.ceil((d / AVG_SPEED) * 60);
  };

  const getArrivalTime = () => {
    const mins = getTravelMinutes();
    if (!mins) return "--";

    const now = new Date();
    now.setMinutes(now.getMinutes() + mins);

    return now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  /* ================= FARE ================= */
  const getFare = () => {
    const d = getDistance();
    if (!d) return 0;
    return Math.round(d * RIDE_TYPES[rideType].rate * surge);
  };

  const toggleMood = (id) => {
    setSelectedMoods((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  /* ================= BOOK RIDE ================= */
  const bookRide = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    let finalCoords = { ...coords };

    if (!pickup || !drop) {
      alert("Please ensure both pickup and destination are set.");
      return;
    }

    // Auto-search coords if missing
    if (!finalCoords.pickup && pickup.length >= 3) {
      try {
        const res = await api.get(`/map/search?q=${pickup}`);
        if (res.data.length > 0) {
          const item = res.data[0];
          finalCoords.pickup = [parseFloat(item.lat), parseFloat(item.lon)];
        }
      } catch (err) { console.error(err); }
    }

    if (!finalCoords.drop && drop.length >= 3) {
      try {
        const res = await api.get(`/map/search?q=${drop}`);
        if (res.data.length > 0) {
          const item = res.data[0];
          finalCoords.drop = [parseFloat(item.lat), parseFloat(item.lon)];
        }
      } catch (err) { console.error(err); }
    }

    if (!finalCoords.pickup || !finalCoords.drop) {
      alert("Location coordinates missing. Please select locations from the search results.");
      return;
    }

    if (!distance || distance <= 0) {
      alert("Route distance is still being calculated. Please wait a moment for the map to update.");
      return;
    }

    const driver = drivers.find((d) => d.available);
    if (!driver) {
      alert("No drivers available");
      return;
    }

    /* ⚡️ BACKEND BOOKING */
    try {
      const tripData = {
        userId: user.id || user._id,
        pickup,
        drop,
        stops,
        coords: finalCoords, // Use resolved coords
        distance,
        fare: getFare(),
        carType: RIDE_TYPES[rideType].label,
        paymentMethod,
        moods: selectedMoods
      };

      // Call Backend
      const res = await api.post("/trip", tripData);
      const trip = { ...tripData, ...res.data };

      // Navigate to tracking page
      navigate("/booking-status", { state: { trip } });

    } catch (err) {
      console.error(err);
      alert("Booking Failed: " + (err.response?.data?.msg || "Server Error"));
    }
  };

  /* ================= UI ================= */
  return (
    <div className="container">
      <div className="card">
        <h1>Request a Ride</h1>

        {/* INPUTS */}
        <div className="input-group" style={{ position: 'relative' }}>
          <span role="img" aria-label="pickup">📍</span>
          <input
            placeholder="Where from?"
            value={pickup}
            disabled={!isLoggedIn}
            onClick={() => !isLoggedIn && navigate("/login")}
            onChange={(e) => handleSearch(e.target.value, 'pickup')}
          />
          <button
            onClick={handleCurrentLocation}
            style={styles.currentLocBtn}
          >📍 Current</button>

          {activeInput === 'pickup' && results.length > 0 && (
            <div style={styles.resultsDropdown}>
              {results.map((item, id) => (
                <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                  {item.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* INTERMEDIATE STOPS */}
        <div style={{ margin: '10px 0' }}>
          {stops.map((stop, index) => (
            <div key={stop.id} className="input-group" style={{ position: 'relative', marginBottom: '10px' }}>
              <span role="img" aria-label="stop">🛑</span>
              <input
                placeholder={`Stop ${index + 1}`}
                value={stop.name}
                onChange={(e) => handleSearch(e.target.value, 'stop', stop.id)}
                style={{ paddingRight: '40px' }}
              />
              <button
                onClick={() => removeStop(stop.id)}
                style={styles.removeStopBtn}
              >✕</button>

              {activeInput === stop.id && results.length > 0 && (
                <div style={styles.resultsDropdown}>
                  {results.map((item, id) => (
                    <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                      {item.display_name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {stops.length < 3 && (
            <button onClick={addStop} style={styles.addStopBtn}>
              + Add stop
            </button>
          )}
        </div>

        <div className="input-group" style={{ position: 'relative' }}>
          <span role="img" aria-label="drop">🏁</span>
          <input
            placeholder="Where to?"
            value={drop}
            disabled={!isLoggedIn}
            onClick={() => !isLoggedIn && navigate("/login")}
            onChange={(e) => handleSearch(e.target.value, 'drop')}
          />

          {activeInput === 'drop' && results.length > 0 && (
            <div style={styles.resultsDropdown}>
              {results.map((item, id) => (
                <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                  {item.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {coords.pickup && coords.drop && (
          <MapComponent
            initialPickup={coords.pickup}
            initialDrop={coords.drop}
            initialStops={coords.stops}
            onSelectionChange={(data) => {
              setDistance(data.distance);
              setCoords({ pickup: data.pickup, drop: data.drop, stops: data.stops || coords.stops });
            }}
          />
        )}

        {/* INFO STATS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>DISTANCE</p>
            <strong>{getDistance() || "--"} km</strong>
          </div>
          <div className="text-center">
            <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>TIME</p>
            <strong>{getTravelMinutes()} min</strong>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 600 }}>ETA</p>
            <strong>{getArrivalTime()}</strong>
          </div>
        </div>

        {/* MOOD SELECTOR */}
        <div className="mood-selection-container">
          <h3>Choose your Mood</h3>
          <div className="mood-grid">
            {RIDE_MOODS.map((mood) => (
              <div
                key={mood.id}
                className={`mood-item ${selectedMoods.includes(mood.id) ? "selected" : ""}`}
                onClick={() => toggleMood(mood.id)}
              >
                <span className="mood-icon">{mood.icon}</span>
                <span className="mood-label">{mood.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIDE SELECTOR */}
        <h3>Choose a Ride</h3>
        <div className="ride-selector">
          {Object.entries(RIDE_TYPES).map(([key, r]) => (
            <div
              key={key}
              className={`ride-option ${rideType === key ? 'selected' : ''}`}
              onClick={() => setRideType(key)}
            >
              <img src={r.image} alt={r.label} className="ride-img" />
              <div className="ride-info">
                <span className="ride-name">{r.label}</span>
                {surge > 1 && <span style={{ color: 'red', fontSize: '0.8rem' }}>⚡ {surge}x Surge</span>}
              </div>
              <div className="ride-price">
                ₹{Math.round((getDistance() || 0) * r.rate * surge)}
              </div>
            </div>
          ))}
        </div>

        {/* PAYMENT */}
        <h3>Payment</h3>
        <div className="payment-tabs">
          {["upi", "card", "wallet"].map((m) => (
            <div
              key={m}
              className={`payment-tab ${paymentMethod === m ? 'selected' : ''}`}
              onClick={() => setPaymentMethod(m)}
            >
              {m.toUpperCase()}
            </div>
          ))}
        </div>

        {/* ACTIONS */}
        <button className="btn-primary" onClick={bookRide}>
          Confirm {RIDE_TYPES[rideType].label}
        </button>

      </div>
    </div>
  );
};

const styles = {
  resultsDropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    zIndex: 1000,
    maxHeight: '200px',
    overflowY: 'auto'
  },
  resultItem: {
    padding: '12px 16px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    borderBottom: '1px solid #eee',
    transition: 'background 0.2s'
  },
  currentLocBtn: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: '#f1f3f4',
    border: '1px solid #ccc',
    borderRadius: '20px',
    padding: '4px 10px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    zIndex: 2
  },
  addStopBtn: {
    background: 'none',
    border: 'none',
    color: '#276EF1',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    padding: '5px 0'
  },
  removeStopBtn: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: '#eee',
    border: 'none',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    fontSize: '0.7rem'
  }
};

export default Ride;
