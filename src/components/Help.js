const Help = () => {
  return (
    <div style={styles.container}>
      <h1>❓ Help & Support</h1>

      <h3>Frequently Asked Questions</h3>

      <p><strong>How do I book a ride?</strong></p>
      <p>Enter pickup and drop location and select ride type.</p>

      <p><strong>How do I cancel a ride?</strong></p>
      <p>You can cancel the ride before driver arrives.</p>

      <p><strong>Is Uber safe?</strong></p>
      <p>Yes, Uber provides ride tracking and emergency assistance.</p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px"
  }
};

export default Help;
