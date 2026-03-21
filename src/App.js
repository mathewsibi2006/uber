import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

/* Layout */
import Navbar from "./components/Navbar";

/* Public Pages */
import Home from "./components/Home";
import Ride from "./components/Ride";
import Drive from "./components/Drive";
import Business from "./components/Business";
import About from "./components/About";
import Help from "./components/Help";
import BookingStatus from "./components/BookingStatus";

/* Auth Pages */
import Login from "./components/Login";
import Registration from "./components/Registration";

/* Dashboards */
import Admin from "./components/Admin";
import User from "./components/User";

/* Trips */
import UserTrips from "./components/UserTrips";
import DriverTrips from "./components/DriverTrips";
import Profile from "./components/Profile";

/* Driver Docs */
import DriverDocuments from "./components/DriverDocuments";
import AdminVerifyDocs from "./components/AdminVerifyDocs";

/* Route Guard */
import AdminRoute from "./components/AdminRoute";

function App() {

  // 🔔 Ask notification permission once
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // 🔥 TEST BACKEND CONNECTION (VERY IMPORTANT)
  useEffect(() => {
    fetch("https://ridex-backend-wra2.onrender.com/api/test-route")
      .then(res => res.json())
      .then(data => console.log("✅ Backend Connected:", data))
      .catch(err => console.error("❌ Backend Error:", err));
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* -------- PUBLIC -------- */}
        <Route path="/" element={<Home />} />
        <Route path="/ride" element={<Ride />} />
        <Route path="/drive" element={<Drive />} />
        <Route path="/business" element={<Business />} />
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/booking-status" element={<BookingStatus />} />

        {/* -------- AUTH -------- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* -------- USER -------- */}
        <Route path="/user" element={<User />} />
        <Route path="/user/trips" element={<UserTrips />} />
        <Route path="/user/profile" element={<Profile />} />

        {/* -------- DRIVER -------- */}
        <Route path="/driver/trips" element={<DriverTrips />} />
        <Route path="/driver/documents" element={<DriverDocuments />} />

        {/* -------- ADMIN (PROTECTED) -------- */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/verify-docs"
          element={
            <AdminRoute>
              <AdminVerifyDocs />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;