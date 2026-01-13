export const sendNotification = ({ title, message, role }) => {
  const notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

  notifications.unshift({
    id: Date.now(),
    title,
    message,
    role,
    read: false,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("notifications", JSON.stringify(notifications));

  // 🔔 Browser Notification
  if (Notification.permission === "granted") {
    new Notification(title, { body: message });
  }
};
