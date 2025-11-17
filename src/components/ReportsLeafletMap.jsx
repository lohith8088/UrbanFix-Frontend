// src/components/ReportsLeafletMap.jsx
import React, { useMemo, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  CircleMarker,
} from "react-leaflet";

const containerStyle = {
  width: "100%",
  height: "500px",
};

// Helper: auto-fit to markers + fix size when tab becomes visible
function MapEffects({ reportsWithLocation, defaultCenter, active }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Always fix container size when tab is active
    if (active) {
      setTimeout(() => {
        map.invalidateSize();
      }, 0);
    }

    // Fit to bounds if we have at least one report with coordinates
    if (active && reportsWithLocation.length > 0) {
      const bounds = reportsWithLocation.map((r) => [
        r.location.coordinates[1], // lat
        r.location.coordinates[0], // lng
      ]);
      map.fitBounds(bounds, { padding: [40, 40] }); // little margin
    } else if (active && reportsWithLocation.length === 0) {
      // Fallback center
      map.setView([defaultCenter.lat, defaultCenter.lng], 13);
    }
  }, [active, map, reportsWithLocation, defaultCenter]);

  return null;
}

function statusColor(status) {
  switch (status) {
    case "Resolved":
      return "green";
    case "Approved":
      return "blue";
    case "Rejected":
      return "red";
    case "Ongoing":
      return "orange";
    default:
      return "gray"; // Pending, unknown
  }
}

export default function ReportsLeafletMap({
  reports,
  defaultCenter,
  isActive = true,
}) {
  // Filter only reports that actually have coordinates
  const reportsWithLocation = useMemo(
    () =>
      reports.filter(
        (r) =>
          r.location &&
          Array.isArray(r.location.coordinates) &&
          r.location.coordinates.length === 2
      ),
    [reports]
  );

  const initialCenter = [
    defaultCenter.lat,
    defaultCenter.lng,
  ]; // used just for initial render; MapEffects will adjust

  return (
    <div style={containerStyle}>
      <MapContainer
        center={initialCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <MapEffects
          reportsWithLocation={reportsWithLocation}
          defaultCenter={defaultCenter}
          active={isActive}
        />

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {reportsWithLocation.map((r) => {
          const lat = r.location.coordinates[1];
          const lng = r.location.coordinates[0];
          const color = statusColor(r.status);

          return (
            <CircleMarker
              key={r._id}
              center={[lat, lng]}
              radius={8}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.8 }}
            >
              <Popup>
                <strong>{r.title}</strong>
                <br />
                {r.category}
                <br />
                Status: {r.status}
                <br />
                <small>{r.address}</small>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
