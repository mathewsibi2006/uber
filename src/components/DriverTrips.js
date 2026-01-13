const DriverTrips = () => {
  const driverName = "Rahul"; // simulated logged-in driver
  const trips = JSON.parse(localStorage.getItem("trips")) || [];

  const myTrips = trips.filter(
    (trip) => trip.driver === driverName
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>🚘 Driver Trip History</h1>

      {myTrips.length === 0 ? (
        <p>No trips assigned yet.</p>
      ) : (
        myTrips.map((trip, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px"
            }}
          >
            <p><strong>Pickup:</strong> {trip.pickup}</p>
            <p><strong>Drop:</strong> {trip.drop}</p>
            <p><strong>Fare:</strong> {trip.fare}</p>
            <p><strong>Date:</strong> {trip.date}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default DriverTrips;
