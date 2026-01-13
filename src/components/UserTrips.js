const UserTrips = () => {
  const trips = JSON.parse(localStorage.getItem("trips")) || [];

  return (
    <div style={{ padding: "30px" }}>
      <h1>📜 My Trip History</h1>

      {trips.length === 0 ? (
        <p>No trips found.</p>
      ) : (
        trips.map((trip, index) => (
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
            <p><strong>Driver:</strong> {trip.driver}</p>
            <p><strong>Ride Type:</strong> {trip.rideType}</p>
            <p><strong>Distance:</strong> {trip.distance} km</p>
            <p><strong>Fare:</strong> {trip.fare}</p>
            <p><strong>Payment:</strong> {trip.paymentMethod.toUpperCase()}</p>
            <p><strong>Date:</strong> {trip.date}</p>

            <button
              onClick={() =>
                alert(
                  `🧾 Invoice
Pickup: ${trip.pickup}
Drop: ${trip.drop}
Fare: ${trip.fare}
Payment: ${trip.paymentMethod.toUpperCase()}
Date: ${trip.date}`
                )
              }
            >
              View Invoice
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default UserTrips;
