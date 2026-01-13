import { useEffect, useState } from "react";

const Notifications = ({ role }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const all =
      JSON.parse(localStorage.getItem("notifications")) || [];

    setNotifications(all.filter((n) => n.role === role));
  }, []);

  return (
    <div style={styles.box}>
      <h3>🔔 Notifications</h3>

      {notifications.length === 0 && <p>No notifications</p>}

      {notifications.map((n) => (
        <div key={n.id} style={styles.card}>
          <strong>{n.title}</strong>
          <p>{n.message}</p>
          <small>{n.date}</small>
        </div>
      ))}
    </div>
  );
};

const styles = {
  box: {
    padding: 20
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10
  }
};

export default Notifications;
