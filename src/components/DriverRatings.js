const DriverRatings = () => {
  const ratings = JSON.parse(localStorage.getItem("ratings")) || [];

  const driverRatings = ratings.filter(
    (r) => r.to === "user"
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>⭐ Rate Users</h1>

      {driverRatings.length === 0 ? (
        <p>No pending ratings</p>
      ) : (
        driverRatings.map((r, index) => (
          <div key={index} style={{ border: "1px solid #ccc", padding: "15px" }}>
            <p>Trip ID: {r.tripId}</p>
            <p>Rating: {r.rating} ⭐</p>
            <p>Feedback: {r.feedback}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default DriverRatings;
