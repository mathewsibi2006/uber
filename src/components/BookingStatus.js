import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MapComponent from "./MapComponent";

const BookingStatus = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const trip = location.state?.trip;
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const [rideStatus, setRideStatus] = useState("booked");
    const [rating, setRating] = useState(5);
    const [feedback, setFeedback] = useState("");

    // Simulation State
    const [roadPath, setRoadPath] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [carCoord, setCarCoord] = useState(null);
    const [etaMins, setEtaMins] = useState(0);
    const [initialEta, setInitialEta] = useState(0);

    /* 🛣️ FETCH FULL PATH FOR SIMULATION */
    useEffect(() => {
        if (!trip || !trip.coords) return;

        const { pickup, drop, stops } = trip.coords;
        const points = [pickup, ...stops, drop].filter(p => p !== null);
        const coordsString = points.map(p => `${p[1]},${p[0]}`).join(';');

        const fetchPath = async () => {
            try {
                const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`);
                const data = await res.json();
                if (data.code === 'Ok' && data.routes.length > 0) {
                    const fullPath = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
                    setRoadPath(fullPath);
                    setCarCoord(fullPath[0]);
                    const eta = Math.ceil((data.routes[0].duration / 60));
                    setEtaMins(eta || 1);
                    setInitialEta(eta || 1);
                }
            } catch (err) {
                console.error("Simulation Path error:", err);
            }
        };
        fetchPath();
    }, [trip]);

    /* 🏎️ LIVE MOVEMENT SIMULATION (5s Interval) */
    useEffect(() => {
        if (roadPath.length < 2 || rideStatus !== "booked") return;

        // Slow down the simulation for more realism.
        const estimatedEta = initialEta || Math.ceil((trip.distance / 30) * 60);
        // We want the simulation to take about 95% of real time for max realism as requested
        const simFactor = 0.95;
        const targetDurationSec = estimatedEta * 60 * simFactor;
        const totalIntervals = Math.max(12, Math.ceil(targetDurationSec / 5)); // 5 is the interval in seconds

        const stepIncrement = Math.max(1, Math.ceil(roadPath.length / totalIntervals));

        const interval = setInterval(() => {
            setCurrentStep(prev => {
                const next = prev + stepIncrement;

                if (next >= roadPath.length - 1) {
                    clearInterval(interval);
                    setCarCoord(roadPath[roadPath.length - 1]);
                    setCurrentStep(roadPath.length - 1);
                    setEtaMins(0);
                    setRideStatus("completed");

                    // ✅ Mark trip as completed in backend
                    api.patch(`/trip/complete/${trip._id || trip.id}`)
                        .then(() => console.log("Trip completed in DB"))
                        .catch(err => console.error("Finalization error:", err));

                    return roadPath.length - 1;
                }

                setCarCoord(roadPath[next]);

                // Update dynamic ETA proportionally
                const progress = (next / roadPath.length);
                setEtaMins(Math.max(1, Math.ceil(estimatedEta * (1 - progress))));

                return next;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [roadPath, rideStatus, trip?.distance]);

    useEffect(() => {
        if (!trip) {
            navigate("/");
            return;
        }
    }, [trip, navigate]);

    const submitRating = async () => {
        try {
            const ratingData = {
                userId: user.id || user._id,
                tripId: trip._id || trip.id,
                driver: trip.driver,
                rating,
                feedback,
                date: new Date().toLocaleString()
            };
            await api.post("/rating", ratingData);
            alert("⭐ Thank you for your feedback!");
            navigate("/");
        } catch (err) {
            alert("Failed to submit rating");
        }
    };

    const getDroppingTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() + etaMins);
        return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    const progressPercent = roadPath.length > 0 ? (currentStep / (roadPath.length - 1)) * 100 : 0;

    if (!trip) return null;

    return (
        <div className="container" style={{ paddingBottom: '80px' }}>
            <div className="card">
                <h1 className="text-center" style={{ margin: '10px 0' }}>
                    {rideStatus === "booked" ? "🚖 Ride in Progress..." :
                        rideStatus === "cancelled" ? "❌ Ride Cancelled" : "✅ Journey Complete!"}
                </h1>

                {/* PROGRESS BAR */}
                {rideStatus === "booked" && (
                    <div style={{ margin: '15px 0' }}>
                        <div style={{ height: '6px', width: '100%', background: '#eee', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${progressPercent}%`, background: '#276EF1', transition: 'width 0.5s ease' }}></div>
                        </div>
                        <p style={{ textAlign: 'right', fontSize: '0.7rem', color: '#888', marginTop: '5px' }}>
                            Trip Progress: {Math.round(progressPercent)}%
                        </p>
                    </div>
                )}

                {/* MAP SIMULATION */}
                {trip.coords && (
                    <div style={{ position: 'relative', marginBottom: '20px' }}>
                        <MapComponent
                            initialPickup={trip.coords.pickup}
                            initialDrop={trip.coords.drop}
                            initialStops={trip.coords.stops}
                            carCoord={carCoord}
                        />
                        {rideStatus === "booked" && (
                            <div style={{ position: 'absolute', top: 15, left: 15, zIndex: 1000, background: 'white', padding: '10px 15px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                <p style={{ fontSize: '0.7rem', color: '#666', marginBottom: '2px' }}>ETA UPDATING</p>
                                <strong style={{ color: '#276EF1' }}>🏃 {etaMins} min</strong>
                            </div>
                        )}
                    </div>
                )}

                {/* TIME INDICATORS */}
                <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '25px', textAlign: 'center' }}>
                    <div>
                        <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '5px' }}>STATUS</p>
                        <strong style={{ fontSize: '1.2rem', color: '#276EF1' }}>{rideStatus === "booked" ? "Moving" : "Done"}</strong>
                    </div>
                    <div>
                        <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '5px' }}>REMAINING</p>
                        <strong style={{ fontSize: '1.2rem' }}>{etaMins > 0 ? `${etaMins} min` : "Arrived"}</strong>
                    </div>
                    <div>
                        <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '5px' }}>ARRIVAL</p>
                        <strong style={{ fontSize: '1.2rem', color: '#05a35e' }}>{rideStatus === "booked" ? getDroppingTime() : "Arrived"}</strong>
                    </div>
                </div>

                <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span><strong>Driver:</strong></span>
                        <span>{trip.driver || "Rahul Sharma"}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span><strong>Vehicle:</strong></span>
                        <span>{trip.rideType}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span><strong>Total Distance:</strong></span>
                        <span>{trip.distance || "--"} km</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span><strong>OTP:</strong></span>
                        <span style={{ letterSpacing: '2px', fontWeight: 800, color: '#276EF1' }}>{trip.otp}</span>
                    </div>
                </div>

                {rideStatus === "cancelled" && (
                    <button className="btn-primary" onClick={() => navigate("/ride")}>Book Another Ride</button>
                )}

                {rideStatus === "completed" && (
                    <div className="mt-3">
                        <h3 className="text-center">How was your ride?</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, margin: '20px 0' }}>
                            {[1, 2, 3, 4, 5].map((r) => (
                                <span
                                    key={r}
                                    style={{ fontSize: '2rem', cursor: 'pointer', opacity: rating >= r ? 1 : 0.3 }}
                                    onClick={() => setRating(r)}
                                >
                                    ⭐
                                </span>
                            ))}
                        </div>
                        <div className="input-group">
                            <input
                                placeholder="Add a comment..."
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                            />
                        </div>
                        <button className="btn-primary" onClick={submitRating}>Submit Rating</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingStatus;
