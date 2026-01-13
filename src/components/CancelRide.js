import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const CancelRide = () => {
  const [trip, setTrip] = useState(null);
  const [canCancel, setCanCancel] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedTrip = JSON.parse(localStorage.getItem("currentTrip"));
    if (!savedTrip) return;

    setTrip(savedTrip);

    const timer = setTimeout(() => {
      setCanCancel(false);
      navigate("/rate-trip");
    }, 180000); // 3 minutes

    return () => clearTimeout(timer);
  }, [navigate]);

  const cancelRide = () => {
    localStorage.removeItem("currentTrip");
    alert("❌ Ride Cancelled");
    navigate("/ride");
  };

  if (!trip) return <p>No active ride</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>🚕 Ride in Progress</h1>
      <p>Pickup: {trip.pickup}</p>
      <p>Drop: {trip.drop}</p>

      {canCancel ? (
        <button onClick={cancelRide} style={{background:"red",color:"white"}}>
          Cancel Ride
        </button>
      ) : (
        <p>❌ Cancellation time expired</p>
      )}
    </div>
  );
};

export default CancelRide;
