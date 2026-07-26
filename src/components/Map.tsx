import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap,
} from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";
import { restrooms } from "../data/restrooms";
import ChangeView from "./ChangeView";

const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function FlyToRestroom({ selectedRestroom }: any) {
  const map = useMap();

  useEffect(() => {
    if (selectedRestroom) {
      map.flyTo([selectedRestroom.lat, selectedRestroom.lng], 17, {
        duration: 1.5,
      });
    }
  }, [selectedRestroom, map]);

  return null;
}

export default function MapComponent({ selectedRestroom }: any) {
  const [position, setPosition] = useState<[number, number]>([
    12.9716, 77.5946,
  ]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (location) => {
        setPosition([location.coords.latitude, location.coords.longitude]);
      },
      () => {
        console.log("Location denied");
      }
    );
  }, []);

  return (
    <MapContainer
      center={position}
      zoom={14}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <ChangeView center={position} />

      <FlyToRestroom selectedRestroom={selectedRestroom} />

      <TileLayer
        attribution="© Stadia Maps © OpenStreetMap contributors"
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
      />

      <CircleMarker
        center={position}
        radius={10}
        pathOptions={{
          color: "#FFFFFF",
          weight: 4,
          fillColor: "#93C5FD",
          fillOpacity: 1,
        }}
      >
        <Popup>📍 You are here</Popup>
      </CircleMarker>

      {restrooms.map((restroom) => {
        const fullStars = Math.round(restroom.rating);
        const emptyStars = 5 - fullStars;

        return (
          <Marker
            key={restroom.id}
            position={[restroom.lat, restroom.lng]}
            icon={blueIcon}
            ref={(marker) => {
              if (
                selectedRestroom &&
                selectedRestroom.id === restroom.id &&
                marker
              ) {
                setTimeout(() => {
                  marker.openPopup();
                }, 700);
              }
            }}
          >
            <Popup>
              <div style={{ minWidth: "220px" }}>
                <div
                  style={{
                    fontWeight: "700",
                    fontSize: "16px",
                    marginBottom: "8px",
                  }}
                >
                  {restroom.name}
                </div>

                <div
                  style={{
                    fontSize: "18px",
                    marginBottom: "10px",
                    color: "#F59E0B",
                    letterSpacing: "1px",
                  }}
                >
                  {"★".repeat(fullStars)}
                  <span style={{ color: "#D1D5DB" }}>
                    {"★".repeat(emptyStars)}
                  </span>

                  <span
                    style={{
                      color: "#6B7280",
                      fontSize: "14px",
                      marginLeft: "8px",
                    }}
                  >
                    ({restroom.rating})
                  </span>
                </div>

                <div>💰 {restroom.free ? "Free" : "Paid"}</div>

                <div>
                  ♿ {restroom.accessible ? "Accessible" : "Not Accessible"}
                </div>

                <div style={{ marginBottom: "16px" }}>🕒 {restroom.open}</div>

                <button
                  onClick={() => {
                    const url =
                      `https://www.google.com/maps/dir/?api=1` +
                      `&origin=${position[0]},${position[1]}` +
                      `&destination=${restroom.lat},${restroom.lng}` +
                      `&travelmode=driving`;

                    window.open(url, "_blank");
                  }}
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "#2563EB",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "15px",
                  }}
                >
                  Get Directions
                </button>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
