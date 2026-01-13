const RatingsHistory = () => {
  const ratings = JSON.parse(localStorage.getItem("ratings")) || [];

  return (
    <div style={{ padding: "30px" }}>
      <h1>⭐ Ratings & Feedback</h1>

      {ratings.length === 0 ? (
        <p>No ratings yet</p>
      ) : (
        ratings.map((r, index) => (
          <div key={index} style={{ border: "1px solid #ccc", padding: "15px" }}>
            <p><strong>From:</strong> {r.from}</p>
            <p><strong>To:</strong> {r.to}</p>
            <p><strong>Name:</strong> {r.name}</p>
            <p><strong>Rating:</strong> {r.rating} ⭐</p>
            <p><strong>Feedback:</strong> {r.feedback}</p>
            <p><strong>Date:</strong> {r.date}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default RatingsHistory;
