import { useState } from "react";

const Drive = () => {
  const [driver, setDriver] = useState({
    name: "",
    age: "",
    phone: "",
    vehicleType: "",
    vehicleNumber: "",
    licenseNumber: "",
    city: "",
    userPhoto: "",
    licensePhoto: "",
    vehiclePhoto: ""
  });

  /* ---------------- HANDLE TEXT INPUT ---------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDriver((prev) => ({ ...prev, [name]: value }));
  };

  /* ---------------- HANDLE IMAGE UPLOAD ---------------- */
  const handleImageUpload = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setDriver((prev) => ({
        ...prev,
        [name]: reader.result
      }));
    };
    reader.readAsDataURL(file);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      name,
      age,
      phone,
      vehicleType,
      vehicleNumber,
      licenseNumber,
      city,
      userPhoto,
      licensePhoto,
      vehiclePhoto
    } = driver;

    if (
      !name ||
      !age ||
      !phone ||
      !vehicleType ||
      !vehicleNumber ||
      !licenseNumber ||
      !city ||
      !userPhoto ||
      !licensePhoto ||
      !vehiclePhoto
    ) {
      alert("Please fill all details and upload all photos");
      return;
    }

    if (Number(age) < 18) {
      alert("Driver must be at least 18 years old");
      return;
    }

    const drivers = JSON.parse(localStorage.getItem("drivers")) || [];

    drivers.push({
      id: Date.now(),
      ...driver,
      status: "Pending",
      createdAt: new Date().toLocaleString()
    });

    localStorage.setItem("drivers", JSON.stringify(drivers));

    alert("✅ Driver registered successfully! Waiting for admin approval.");

    setDriver({
      name: "",
      age: "",
      phone: "",
      vehicleType: "",
      vehicleNumber: "",
      licenseNumber: "",
      city: "",
      userPhoto: "",
      licensePhoto: "",
      vehiclePhoto: ""
    });
  };

  return (
    <div style={styles.container}>
      <h1>🚗 Drive with RideX</h1>
      <p>Register as a driver and start earning.</p>

      <form onSubmit={handleSubmit}>
        {/* BASIC DETAILS */}
        <input
          name="name"
          placeholder="Full Name"
          value={driver.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={driver.age}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={driver.phone}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="vehicleType"
          value={driver.vehicleType}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select Vehicle Type</option>
          <option value="Bike">Bike</option>
          <option value="Car">Car</option>
          <option value="Auto">Auto</option>
        </select>

        <input
          name="vehicleNumber"
          placeholder="Vehicle Number"
          value={driver.vehicleNumber}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="licenseNumber"
          placeholder="Driving License Number"
          value={driver.licenseNumber}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="city"
          placeholder="City"
          value={driver.city}
          onChange={handleChange}
          style={styles.input}
        />

        {/* DRIVER PHOTO */}
        <label style={styles.label}>Driver Photo</label>
        <input
          type="file"
          accept="image/*"
          name="userPhoto"
          onChange={handleImageUpload}
        />
        {driver.userPhoto && (
          <img src={driver.userPhoto} alt="Driver" style={styles.preview} />
        )}

        {/* LICENSE PHOTO */}
        <label style={styles.label}>Driving License Photo</label>
        <input
          type="file"
          accept="image/*"
          name="licensePhoto"
          onChange={handleImageUpload}
        />
        {driver.licensePhoto && (
          <img src={driver.licensePhoto} alt="License" style={styles.preview} />
        )}

        {/* VEHICLE PHOTO */}
        <label style={styles.label}>Vehicle Photo</label>
        <input
          type="file"
          accept="image/*"
          name="vehiclePhoto"
          onChange={handleImageUpload}
        />
        {driver.vehiclePhoto && (
          <img src={driver.vehiclePhoto} alt="Vehicle" style={styles.preview} />
        )}

        <button type="submit" style={styles.button}>
          Register as Driver
        </button>
      </form>
    </div>
  );
};

/* ---------------- STYLES ---------------- */
const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "30px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  label: {
    fontWeight: "600",
    margin: "10px 0 6px",
    display: "block"
  },
  preview: {
    width: "100%",
    maxHeight: "200px",
    objectFit: "cover",
    borderRadius: "6px",
    marginBottom: "15px",
    border: "1px solid #ddd"
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default Drive;
