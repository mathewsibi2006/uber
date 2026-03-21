import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import api from "../api/axios";
import MapComponent from "./MapComponent";
import BASE_URL from "../api";




const Home = () => {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [stops, setStops] = useState([]); // Array of { id, name, coords, results: [] }
  const [selection, setSelection] = useState({ pickup: null, drop: null, stopsCoords: [], distance: 0 });
  const [results, setResults] = useState([]);
  const [activeInput, setActiveInput] = useState(null); // 'pickup', 'drop', or stop id
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = user?.loggedIn;

  /* 📏 DISTANCE CALCULATION (Road-Based OSRM) */
  useEffect(() => {
    fetch(`${BASE_URL}/api/test-route`)
      .then(res => res.json())
      .then(data => {
        console.log("✅ Backend Response:", data);
      })
      .catch(err => {
        console.error("❌ Error:", err);
      });
  }, []);
  useEffect(() => {
    if (selection.pickup && selection.drop) {
      setLoading(true); // Set loading to true when starting distance calculation
      const fetchRoadDistance = async () => {
        let points = [selection.pickup, ...selection.stopsCoords, selection.drop];
        const coordsString = points.map(p => `${p[1]},${p[0]} `).join(';');

        try {
          const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=false`);
          const data = await res.json();

          if (data.code === 'Ok' && data.routes.length > 0) {
            const roadDist = (data.routes[0].distance / 1000).toFixed(2);
            setSelection(prev => ({ ...prev, distance: parseFloat(roadDist) }));
          } else {
            // Fallback to straight line
            let stDist = 0;
            for (let i = 0; i < points.length - 1; i++) {
              stDist += L.latLng(points[i][0], points[i][1]).distanceTo(L.latLng(points[i + 1][0], points[i + 1][1]));
            }
            setSelection(prev => ({ ...prev, distance: parseFloat((stDist / 1000).toFixed(2)) }));
          }
        } catch (err) {
          console.error("OSRM Dist error:", err);
        } finally {
          setLoading(false); // Set loading to false after calculation (success or error)
        }
      };
      fetchRoadDistance();
    }
  }, [selection.pickup, selection.drop, selection.stopsCoords]);

  /* 🔍 SEARCH HANDLER */
  const handleSearch = async (val, type, stopId = null) => {
    setActiveInput(stopId || type);

    if (type === 'pickup') setPickup(val);
    else if (type === 'drop') setDrop(val);
    else if (type === 'stop') {
      setStops(prev => prev.map(s => s.id === stopId ? { ...s, name: val } : s));
    }

    if (val.length < 3) {
      setResults([]);
      return;
    }

    try {
      const res = await api.get(`/map/search?q=${val}`);
      setResults(res.data);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const selectLocation = (item) => {
    setLoading(true); // Added loading state
    const coords = [parseFloat(item.lat), parseFloat(item.lon)];
    const name = item.display_name.split(',')[0] + ", " + (item.display_name.split(',')[1] || "");

    if (activeInput === 'pickup') {
      setPickup(name);
      setSelection(prev => ({ ...prev, pickup: coords, pickupName: name }));
    } else if (activeInput === 'drop') {
      setDrop(name);
      setSelection(prev => ({ ...prev, drop: coords, dropName: name }));
    } else {
      // It's a stop
      const stopId = activeInput;
      setStops(prev => prev.map(s => s.id === stopId ? { ...s, name: name, coords: coords } : s));
      setSelection(prev => {
        const newStopsCoords = prev.stopsCoords.map((c, idx) => {
          const currentStop = stops[idx];
          return currentStop && currentStop.id === stopId ? coords : c;
        });
        // Ensure all stops are correctly mapped, including new ones
        const updatedStops = stops.map(s => s.id === stopId ? { ...s, name: name, coords: coords } : s);
        return { ...prev, stopsCoords: updatedStops.map(s => s.coords).filter(c => c) };
      });
    }
    setResults([]);
    setActiveInput(null);
    // setLoading(false); // Loading will be set to false by useEffect after distance calculation
  };

  const addStop = () => {
    if (stops.length >= 3) {
      alert("Maximum 3 stops allowed");
      return;
    }
    setStops([...stops, { id: Date.now(), name: "", coords: null }]);
  };

  const removeStop = (id) => {
    const updatedStops = stops.filter(s => s.id !== id);
    setStops(updatedStops);
    setSelection(prev => ({
      ...prev,
      stopsCoords: updatedStops.map(s => s.coords).filter(c => c)
    }));
  };

  /* 🚀 SEE PRICES */
  const handleSeePrices = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    let finalSelection = { ...selection };

    // If coordinates are missing, try to auto-select the first result for both pickup and drop
    if (!finalSelection.pickup && pickup.length >= 3) {
      try {
        const res = await api.get(`/map/search?q=${pickup}`);
        if (res.data.length > 0) {
          const item = res.data[0];
          finalSelection.pickup = [parseFloat(item.lat), parseFloat(item.lon)];
          finalSelection.pickupName = item.display_name.split(',')[0] + ", " + (item.display_name.split(',')[1] || "");
        }
      } catch (err) { console.error("Auto-pickup search error:", err); }
    }

    if (!finalSelection.drop && drop.length >= 3) {
      try {
        const res = await api.get(`/map/search?q=${drop}`);
        if (res.data.length > 0) {
          const item = res.data[0];
          finalSelection.drop = [parseFloat(item.lat), parseFloat(item.lon)];
          finalSelection.dropName = item.display_name.split(',')[0] + ", " + (item.display_name.split(',')[1] || "");
        }
      } catch (err) { console.error("Auto-drop search error:", err); }
    }

    if (!finalSelection.pickup || !finalSelection.drop) {
      alert("Please enter both pickup and destination. If searching, please select a location from the dropdown.");
      return;
    }

    if (loading) {
      alert("Still calculating route. Please wait a moment...");
      return;
    }

    navigate("/ride", {
      state: {
        pickup: finalSelection.pickupName || pickup,
        drop: finalSelection.dropName || drop,
        stops: stops.map(s => s.name),
        distance: finalSelection.distance || 0,
        coords: { pickup: finalSelection.pickup, drop: finalSelection.drop, stops: finalSelection.stopsCoords }
      }
    });
  };

  const handleSelectionChange = (data) => {
    setSelection(prev => ({ ...prev, ...data }));
    setLoading(false); // Set loading to false when selection changes (e.g., from map)
  };

  const handleMapSelection = (data) => {
    setSelection(data);
    if (data.pickupName) setPickup(data.pickupName);
    if (data.dropName) setDrop(data.dropName);
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true); // Set loading to true when fetching current location
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      const coords = [latitude, longitude];

      try {
        const res = await api.get(`/map/reverse?lat=${latitude}&lon=${longitude}`);
        const data = res.data;

        const name = data.display_name.split(',')[0] + ", " + (data.display_name.split(',')[1] || "");
        setPickup(name);
        setSelection(prev => ({ ...prev, pickup: coords, pickupName: name }));
      } catch (err) {
        console.error("Reverse Geocode error:", err);
        setPickup(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        setSelection(prev => ({ ...prev, pickup: coords, pickupName: "Current Location" }));
      }
    }, (err) => {
      console.error("Geolocation error:", err);
      alert("Unable to retrieve your location. Please check permissions.");
    });
  };

  return (
    <div style={styles.page}>

      {/* Main Section */}
      <div style={styles.container}>
        {/* Left Content */}
        <div style={styles.left}>
          <h1 style={styles.heading}>
            Go anywhere with RideX
          </h1>
          <p style={styles.subheading}>Request a ride, hop in, and go.</p>

          <div style={styles.formCard}>
            <p style={styles.formTitle}>Request a ride</p>

            {/* PICKUP INPUT */}
            <div style={styles.inputGroup}>
              <div style={styles.inputIcon}>📍</div>
              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickup}
                disabled={!isLoggedIn}
                onChange={(e) => handleSearch(e.target.value, 'pickup')}
                style={{ ...styles.input, paddingRight: '100px' }}
              />
              <button
                onClick={handleCurrentLocation}
                style={styles.currentLocBtn}
                title="Use Current Location"
              >
                📍 Current
              </button>
              {activeInput === 'pickup' && results.length > 0 && (
                <div style={styles.resultsDropdown}>
                  {results.map((item, id) => (
                    <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                      {item.display_name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* INTERMEDIATE STOPS */}
            {stops.map((stop, index) => (
              <div key={stop.id} style={styles.inputGroup}>
                <div style={styles.inputIcon}>🛑</div>
                <input
                  type="text"
                  placeholder={`Stop ${index + 1}`}
                  value={stop.name}
                  onChange={(e) => handleSearch(e.target.value, 'stop', stop.id)}
                  style={{ ...styles.input, paddingRight: "40px" }}
                />
                <button
                  onClick={() => removeStop(stop.id)}
                  style={styles.removeStopBtn}
                >✕</button>
                {activeInput === stop.id && results.length > 0 && (
                  <div style={styles.resultsDropdown}>
                    {results.map((item, id) => (
                      <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                        {item.display_name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button onClick={addStop} style={styles.addStopBtn}>
              + Add stop
            </button>

            {/* DROP INPUT */}
            <div style={styles.inputGroup}>
              <div style={styles.inputIcon}>🏁</div>
              <input
                type="text"
                placeholder="Enter destination"
                value={drop}
                disabled={!isLoggedIn}
                onChange={(e) => handleSearch(e.target.value, 'drop')}
                style={styles.input}
              />
              {activeInput === 'drop' && results.length > 0 && (
                <div style={styles.resultsDropdown}>
                  {results.map((item, id) => (
                    <div key={id} style={styles.resultItem} onClick={() => selectLocation(item)}>
                      {item.display_name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selection.distance > 0 && (
              <div style={{ marginBottom: "15px", fontWeight: "600", color: "#276EF1" }}>
                Estimated Distance: {selection.distance} km
              </div>
            )}

            <button style={styles.button} onClick={handleSeePrices}>
              See prices
            </button>

            {!isLoggedIn && (
              <div style={styles.loginHint}>
                <span style={{ color: "#d93025" }}>●</span> Please login to continue
              </div>
            )}
          </div>
        </div>

        {/* Right Image (Replacing Map) */}
        <div style={styles.right}>
          <div style={styles.imageContainer}>
            <img
              src="/media__1772220626973.jpg"
              alt="RideX Brand"
              style={styles.brandImage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    minHeight: "calc(100vh - 80px)",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px"
  },
  container: {
    maxWidth: "1200px",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "60px",
    flexWrap: "wrap"
  },
  left: {
    flex: 1,
    minWidth: "400px"
  },
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minWidth: "400px"
  },
  heading: {
    fontSize: "56px",
    fontWeight: "700",
    marginBottom: "16px",
    lineHeight: "1.1",
    letterSpacing: "-1.5px"
  },
  subheading: {
    fontSize: "20px",
    color: "#555",
    marginBottom: "40px"
  },
  formCard: {
    background: "white",
    padding: "0",
    maxWidth: "400px"
  },
  formTitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "20px"
  },
  inputGroup: {
    position: "relative",
    marginBottom: "12px"
  },
  inputIcon: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1,
    fontSize: "14px"
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 40px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ebebeb",
    background: "#f6f6f6",
    outline: "none",
    transition: "background 0.2s, border-color 0.2s"
  },
  currentLocBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "white",
    border: "1px solid #ddd",
    borderRadius: "20px",
    padding: "4px 10px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    zIndex: 2
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "black",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px"
  },
  addStopBtn: {
    background: "none",
    border: "none",
    color: "#276EF1",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginBottom: "15px",
    padding: "0",
    display: "block",
    textAlign: "left"
  },
  removeStopBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "#eee",
    border: "none",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    cursor: "pointer",
    color: "#666",
    zIndex: 2
  },
  loginHint: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#d93025",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  resultsDropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    background: "white",
    border: "1px solid #ebebeb",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    zIndex: 100,
    maxHeight: "200px",
    overflowY: "auto",
    marginTop: "4px"
  },
  resultItem: {
    padding: "12px 16px",
    fontSize: "14px",
    cursor: "pointer",
    borderBottom: "1px solid #f6f6f6",
    transition: "background 0.2s",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  imageContainer: {
    width: "100%",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    transition: "transform 0.3s ease"
  },
  brandImage: {
    width: "100%",
    display: "block",
    height: "auto",
    objectFit: "cover"
  }
};

export default Home;
