import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const FakeUPI = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const amount = location.state?.amount || 0;

  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    if (!upiId) {
      alert("Enter UPI ID");
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      alert("✅ Payment Successful");
      navigate("/ride", { state: { paid: true } });
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <h2>💳 UPI Payment</h2>

      <p style={styles.amount}>Amount to Pay</p>
      <h1>₹{amount}</h1>

      <div style={styles.apps}>
        <span>📱 Google Pay</span>
        <span>📱 PhonePe</span>
        <span>📱 Paytm</span>
      </div>

      <input
        placeholder="Enter UPI ID (example@upi)"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        style={styles.input}
      />

      <button
        onClick={handlePay}
        disabled={processing}
        style={styles.button}
      >
        {processing ? "Processing..." : "Pay Now"}
      </button>

      <button
        onClick={() => navigate(-1)}
        style={styles.cancel}
      >
        Cancel
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 400,
    margin: "60px auto",
    padding: 30,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  amount: {
    color: "#555",
    marginBottom: 5
  },
  apps: {
    display: "flex",
    justifyContent: "space-around",
    margin: "20px 0",
    fontWeight: "600"
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: 14,
    background: "black",
    color: "white",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer"
  },
  cancel: {
    marginTop: 10,
    background: "transparent",
    border: "none",
    color: "red",
    cursor: "pointer"
  }
};

export default FakeUPI;
