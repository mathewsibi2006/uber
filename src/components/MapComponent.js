import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from "react-leaflet";
import { useEffect, useState, useMemo, useRef } from "react";
import L from "leaflet";

// Fix default marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const carIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png", // Using the same icon as in Ride.js
  iconSize: [35, 35],
  iconAnchor: [17, 17],
});

const AutoFitBounds = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (points && points.length > 1) {
      const bounds = L.latLngBounds(points);
      // use animate: true for smoother transition
      map.fitBounds(bounds, { padding: [50, 50], animate: true });
    }
  }, [points, map]); // Stable points dependency

  return null;
};

const MapComponent = ({ onSelectionChange, initialPickup, initialDrop, initialStops = [], carCoord = null }) => {
  const defaultPosition = [10.0159, 76.3419]; // Kochi
  const [pickupCoord, setPickupCoord] = useState(initialPickup || null);
  const [dropCoord, setDropCoord] = useState(initialDrop || null);
  const [stopsCoords, setStopsCoords] = useState(initialStops || []);
  const [roadPath, setRoadPath] = useState([]);
  const [loadingRoute, setLoadingRoute] = useState(false);

  // Track last reported to avoid loops
  const lastReported = useRef(null);

  // Sync with prop changes
  useEffect(() => { if (initialPickup) setPickupCoord(initialPickup); }, [initialPickup]);
  useEffect(() => { if (initialDrop) setDropCoord(initialDrop); }, [initialDrop]);
  useEffect(() => { if (initialStops) setStopsCoords(initialStops); }, [initialStops]);

  /* 🛣️ FETCH EXACT ROAD ROUTE (OSRM) */
  useEffect(() => {
    const points = [pickupCoord, ...stopsCoords, dropCoord].filter(p => p !== null);
    if (points.length < 2) {
      setRoadPath([]);
      return;
    }

    const fetchExactRoute = async () => {
      setLoadingRoute(true);
      try {
        const coordsString = points.map(p => `${p[1]},${p[0]}`).join(';');
        // overview=full for exact road-hugging geometry
        const url = `https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`;

        const res = await fetch(url);
        const data = await res.json();

        if (data.code === 'Ok' && data.routes.length > 0) {
          const fullPath = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
          const dist = parseFloat((data.routes[0].distance / 1000).toFixed(2));
          setRoadPath(fullPath);

          // Sync with parent ONLY if it's actually a new set of data
          const reportKey = `${pickupCoord}-${dropCoord}-${dist}`;
          if (onSelectionChange && lastReported.current !== reportKey) {
            lastReported.current = reportKey;
            onSelectionChange({
              pickup: pickupCoord,
              drop: dropCoord,
              stops: stopsCoords,
              distance: dist
            });
          }
        }
      } catch (err) {
        console.error("OSRM error:", err);
      } finally {
        setLoadingRoute(false);
      }
    };

    fetchExactRoute();
  }, [pickupCoord, dropCoord, stopsCoords, onSelectionChange]);

  // STABILIZE POINTS for AutoFitBounds
  const cornerPoints = useMemo(() => {
    return [pickupCoord, ...stopsCoords, dropCoord].filter(p => p !== null);
  }, [pickupCoord, dropCoord, stopsCoords]);

  return (
    <div style={{ marginTop: "20px", position: "relative" }}>
      <div style={{ height: "400px", borderRadius: "20px", overflow: "hidden", border: "1px solid #ddd", boxShadow: "0 15px 40px rgba(0,0,0,0.12)" }}>
        <MapContainer center={defaultPosition} zoom={13} style={{ height: "100%", width: "100%" }}>
          {/* CartoDB Positron for a cleaner Google Maps-like aesthetic */}
          <TileLayer
            attribution='&copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />

          {roadPath.length > 1 && (
            <>
              <AutoFitBounds points={cornerPoints} />

              {/* Outer Casing / Glow */}
              <Polyline
                positions={roadPath}
                color="#276EF1"
                weight={14}
                opacity={0.15}
                lineJoin="round"
                smoothFactor={1}
              />
              {/* White Outline like in the picture */}
              <Polyline
                positions={roadPath}
                color="#ffffff"
                weight={10}
                opacity={1}
                lineJoin="round"
                smoothFactor={1}
              />
              {/* Main Road Blue Core */}
              <Polyline
                positions={roadPath}
                color="#276EF1"
                weight={6}
                opacity={1}
                lineJoin="round"
                smoothFactor={1}
              />
            </>
          )}

          {pickupCoord && (
            <Marker position={pickupCoord}>
              <Popup>Start: {pickupCoord.join(', ')}</Popup>
            </Marker>
          )}

          {stopsCoords.map((stop, idx) => (
            <Marker key={idx} position={stop}>
              <Popup>Stop {idx + 1}</Popup>
            </Marker>
          ))}

          {dropCoord && (
            <Marker position={dropCoord}>
              <Popup>Destination</Popup>
            </Marker>
          )}

          {carCoord && (
            <Marker position={carCoord} icon={carIcon} zIndexOffset={1000}>
              <Popup>Driver is here</Popup>
            </Marker>
          )}
        </MapContainer>

        {loadingRoute && (
          <div style={{
            position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)",
            background: "rgba(39, 110, 241, 0.9)", color: "white", padding: "8px 20px",
            borderRadius: "30px", fontSize: "12px", fontWeight: "600",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)", zIndex: 1000,
            backdropFilter: "blur(4px)"
          }}>
            📍 Generating Exact Road Path...
          </div>
        )}
      </div>
      <div style={{ padding: "14px", background: "#fdfdfd", fontSize: "14px", fontWeight: "600", textAlign: "center", color: "#276EF1", border: "1px solid #eee", borderTop: "none", borderRadius: "0 0 20px 20px" }}>
        �️ EXACT ROAD ROUTE ACTIVE
      </div>
    </div>
  );
};

export default MapComponent;
