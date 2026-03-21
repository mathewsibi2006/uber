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

  /* ---------------- HANDLE TEXT ---------------- */
  const handleChange = (e) => {
    setDriver({ ...driver, [e.target.name]: e.target.value });
  };

  /* ---------------- HANDLE IMAGE ---------------- */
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

  /* =================================================
      VALIDATIONS
  ================================================= */

  const validateAge = () => {
    const age = Number(driver.age);
    return age >= 18 && age < 60;
  };

  const validatePhone = () => {
    return /^[0-9]{10}$/.test(driver.phone);
  };

  // Format → AA-12-1234-1234567
  const validateLicense = () => {
    return /^[A-Z]{2}-[0-9]{2}-[0-9]{4}-[0-9]{7}$/.test(driver.licenseNumber);
  };

  // Format → DL 01 AB 1234
  const validateVehicle = () => {
    return /^[A-Z]{2}\s[0-9]{2}\s[A-Z]{2}\s[0-9]{4}$/.test(driver.vehicleNumber);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    /* Required */
    if (
      !driver.name ||
      !driver.age ||
      !driver.phone ||
      !driver.vehicleType ||
      !driver.vehicleNumber ||
      !driver.licenseNumber ||
      !driver.city ||
      !driver.userPhoto ||
      !driver.licensePhoto ||
      !driver.vehiclePhoto
    ) {
      alert("⚠ Please fill all details and upload all photos");
      return;
    }

    /* Age */
    if (!validateAge()) {
      alert("❌ Age must be between 18 and 59 only");
      return;
    }

    /* Phone */
    if (!validatePhone()) {
      alert("❌ Phone number must be exactly 10 digits");
      return;
    }

    /* License */
    if (!validateLicense()) {
      alert("❌ License format must be: AA-12-1234-1234567");
      return;
    }

    /* Vehicle */
    if (!validateVehicle()) {
      alert("❌ Vehicle number format: DL 01 AB 1234");
      return;
    }

    /* Save driver */
    const drivers = JSON.parse(localStorage.getItem("drivers")) || [];

    drivers.push({
      id: Date.now(),
      ...driver,
      status: "Pending",
      createdAt: new Date().toLocaleString()
    });

    localStorage.setItem("drivers", JSON.stringify(drivers));

    alert("✅ Driver registered! Waiting for admin approval.");

    /* Reset */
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

  /* =================================================
      UI
  ================================================= */

  return (
    <div style={styles.container}>
      <h1>🚗 Drive with RideX</h1>
      <p>Register as a driver and start earning.</p>

      <form onSubmit={handleSubmit}>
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
          placeholder="Age (18-59)"
          value={driver.age}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="phone"
          placeholder="Phone (10 digits)"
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
          placeholder="Vehicle No (KL 01 AB 1234)"
          value={driver.vehicleNumber}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="licenseNumber"
          placeholder="License (AA-12-1234-1234567)"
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

        {/* Photos */}
        <label style={styles.label}>Driver Photo</label>
        <input type="file" name="userPhoto" accept="image/*" onChange={handleImageUpload} />
        {driver.userPhoto && <img src={driver.userPhoto} style={styles.preview} alt="" />}

        <label style={styles.label}>License Photo</label>
        <input type="file" name="licensePhoto" accept="image/*" onChange={handleImageUpload} />
        {driver.licensePhoto && <img src={driver.licensePhoto} style={styles.preview} alt="" />}

        <label style={styles.label}>Vehicle Photo</label>
        <input type="file" name="vehiclePhoto" accept="image/*" onChange={handleImageUpload} />
        {driver.vehiclePhoto && <img src={driver.vehiclePhoto} style={styles.preview} alt="" />}

        <button style={styles.button}>Register as Driver</button>
      </form>
    </div>
  );
};

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    maxWidth: 500,
    margin: "40px auto",
    padding: 30,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 0 15px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15
  },
  label: {
    fontWeight: 600,
    marginTop: 10,
    display: "block"
  },
  preview: {
    width: "100%",
    height: 150,
    objectFit: "cover",
    marginBottom: 15
  },
  button: {
    width: "100%",
    padding: 14,
    background: "black",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default Drive;
