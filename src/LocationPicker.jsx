import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./LocationPicker.css";

// Default map marker icon
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Map click handler
function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });

  return null;
}

function LocationPicker({ onLocationSelect }) {
  const [position, setPosition] = useState([25.0961, 85.3131]);
  const [selected, setSelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectPosition = (location) => {
    setPosition([location.lat, location.lng]);
    setSelected(true);
    setError("");

    if (onLocationSelect) {
      onLocationSelect(location);
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location access.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (location) => {
        const coords = {
          lat: location.coords.latitude,
          lng: location.coords.longitude,
        };

        selectPosition(coords);
        setLoading(false);
      },
      () => {
        setError("Location access denied. Please select manually on the map.");
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  return (
    <div className="location-picker">
      <div className="location-picker-header">
        <div>
          <h3>📍 Select Complaint Location</h3>
          <p>Use your current location or select a pin manually.</p>
        </div>

        <button
          type="button"
          className="current-location-btn"
          onClick={getCurrentLocation}
          disabled={loading}
        >
          {loading ? "Getting Location..." : "◎ Use My Current Location"}
        </button>
      </div>

      <MapContainer
        center={position}
        zoom={13}
        className="location-map"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onSelect={selectPosition} />

        <Marker
          position={position}
          icon={markerIcon}
          draggable={true}
          eventHandlers={{
            dragend: (e) => {
              const marker = e.target;
              const coords = marker.getLatLng();

              selectPosition({
                lat: coords.lat,
                lng: coords.lng,
              });
            },
          }}
        />
      </MapContainer>

      <p className="map-instruction">
        Click anywhere on the map or drag the pin to select the location.
      </p>

      {selected && (
        <div className="location-selected">
          <span>✓ Location Selected</span>
          <p>
            Latitude: {position[0].toFixed(6)} | Longitude:{" "}
            {position[1].toFixed(6)}
          </p>
        </div>
      )}

      {error && <p className="location-error">{error}</p>}
    </div>
  );
}

export default LocationPicker;