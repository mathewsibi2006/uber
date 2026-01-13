import { useState } from "react";
import { useNavigate } from "react-router-dom";
import carImage from "../assets/car.png";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const navigate = useNavigate();

  const isLoggedIn = JSON.parse(localStorage.getItem("user"))?.loggedIn;

  /* 🔐 INPUT CLICK HANDLER */
  const handleInputClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  };

  /* 🚀 SEE PRICES */
  const handleSeePrices = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    if (!pickup || !drop) {
      alert("Please enter pickup and drop locations");
      return;
    }

    navigate("/ride", {
      state: { pickup, drop }
    });
  };

  return (
    <div style={styles.page}>
      {/* Location */}
      <p style={styles.location}>
        📍 Kochi, IN <span style={styles.changeCity}>Change city</span>
      </p>

      {/* Main Section */}
      <div style={styles.main}>
        {/* Left Content */}
        <div style={styles.left}>
          <h1 style={styles.heading}>
            Request a ride for now or later
          </h1>

          <input
            type="text"
            placeholder="Pickup location"
            value={pickup}
            disabled={!isLoggedIn}
            onClick={handleInputClick}
            onChange={(e) => setPickup(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Dropoff location"
            value={drop}
            disabled={!isLoggedIn}
            onClick={handleInputClick}
            onChange={(e) => setDrop(e.target.value)}
            style={styles.input}
          />

          <button style={styles.button} onClick={handleSeePrices}>
            See prices
          </button>

          {!isLoggedIn && (
            <p style={{ color: "red", marginTop: "15px" }}>
              Please login to request a ride
            </p>
          )}
        </div>

        {/* Right Image (UNCHANGED) */}
        <div style={styles.right}>
          <img src={carImage} alt="Car" style={styles.image} />
        </div>
      </div>
    </div>
  );
};

/* ---------------- STYLES (UNCHANGED) ---------------- */

const styles = {
  page: {
    padding: "40px 80px",
    fontFamily: "Arial, sans-serif"
  },
  location: {
    fontSize: "14px",
    marginBottom: "30px"
  },
  changeCity: {
    color: "#2563eb",
    cursor: "pointer",
    marginLeft: "6px"
  },
  main: {
    display: "flex",
    alignItems: "center",
    gap: "40px"
  },
  left: {
    flex: 1
  },
  right: {
    flex: 1,
    textAlign: "right"
  },
  heading: {
    fontSize: "44px",
    fontWeight: "700",
    marginBottom: "30px"
  },
  input: {
    width: "100%",
    padding: "16px",
    fontSize: "16px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "16px",
    background: "black",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  image: {
    width: "100%",
    maxWidth: "500px"
  }
};

export default Home;
