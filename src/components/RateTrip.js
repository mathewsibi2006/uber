import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RateTrip = () => {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const navigate = useNavigate();

  const submitRating = () => {
    const trip = JSON.parse(localStorage.getItem("currentTrip"));

    const ratings = JSON.parse(localStorage.getItem("ratings")) || [];
    ratings.push({
      tripId: trip?.id,
      rating,
      feedback,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("ratings", JSON.stringify(ratings));
    localStorage.removeItem("currentTrip");

    alert("⭐ Thank you for your feedback");
    navigate("/user");
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>⭐ Rate Your Ride</h1>

      <select value={rating} onChange={e=>setRating(+e.target.value)}>
        {[5,4,3,2,1].map(r=>(
          <option key={r} value={r}>{r} ⭐</option>
        ))}
      </select>

      <textarea
        placeholder="Feedback (optional)"
        value={feedback}
        onChange={e=>setFeedback(e.target.value)}
      />

      <button onClick={submitRating} style={{marginTop:15}}>
        Submit Rating
      </button>
    </div>
  );
};

export default RateTrip;
