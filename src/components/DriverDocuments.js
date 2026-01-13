import { useState } from "react";

const DriverDocuments = () => {
  const [license, setLicense] = useState(null);
  const [rc, setRc] = useState(null);
  const [insurance, setInsurance] = useState(null);

  const [status, setStatus] = useState("Not Submitted");

  const handleSubmit = () => {
    if (!license || !rc || !insurance) {
      alert("Please upload all documents");
      return;
    }

    const docs = {
      driver: "Rahul", // simulated logged-in driver
      license: license.name,
      rc: rc.name,
      insurance: insurance.name,
      status: "Pending",
      date: new Date().toLocaleString()
    };

    localStorage.setItem("driverDocs", JSON.stringify(docs));
    setStatus("Pending");

    alert("Documents submitted for verification");
  };

  return (
    <div style={styles.container}>
      <h2>🪪 Driver Document Upload</h2>

      <label>Driving License</label>
      <input type="file" onChange={(e) => setLicense(e.target.files[0])} />

      <label>Vehicle RC</label>
      <input type="file" onChange={(e) => setRc(e.target.files[0])} />

      <label>Insurance</label>
      <input type="file" onChange={(e) => setInsurance(e.target.files[0])} />

      <button onClick={handleSubmit} style={styles.button}>
        Submit Documents
      </button>

      <p>
        <strong>Status:</strong>{" "}
        <span style={{ color: status === "Pending" ? "orange" : "green" }}>
          {status}
        </span>
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "5px"
  }
};

export default DriverDocuments;
