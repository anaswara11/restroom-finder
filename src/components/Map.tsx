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
import ChangeView from "./ChangeView";
import type { Place } from "../api/overpass";
import "leaflet/dist/leaflet.css";

const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function FlyToPlace({ selectedPlace }: { selectedPlace: Place | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedPlace) {
      map.flyTo([selectedPlace.lat, selectedPlace.lng], 17, {
        duration: 1.5,
      });
    }
  }, [selectedPlace, map]);

  return null;
}

interface MapProps {
  places: Place[];
  selectedPlace: Place | null;
}

export default function MapComponent({
  places,
  selectedPlace,
}: MapProps) {
  const [position, setPosition] = useState<[number, number]>([
    12.9716,
    77.5946,
  ]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (location) => {
        setPosition([
          location.coords.latitude,
          location.coords.longitude,
        ]);
      },
      () => {
        console.log("Location denied");
      }
    );
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .leaflet-popup-pane {
        z-index: 100000 !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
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

      <FlyToPlace selectedPlace={selectedPlace} />

      <TileLayer
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
      />

      <CircleMarker
        center={position}
        radius={10}
        pathOptions={{
          color: "#FFFFFF",
          weight: 4,
          fillColor: "#F87171",
          fillOpacity: 1,
        }}
      >
        <Popup autoPan={true} autoPanPadding={[50, 150]}>
          You are here
        </Popup>
      </CircleMarker>

      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
          icon={blueIcon}
          ref={(marker) => {
            if (
              selectedPlace &&
              selectedPlace.id === place.id &&
              marker
            ) {
              setTimeout(() => {
                marker.openPopup();
              }, 700);
            }
          }}
        >
          <Popup autoPan={true} autoPanPadding={[50, 150]}>
            <div style={{ minWidth: "220px" }}>
              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                  marginBottom: "10px",
                }}
              >
                {place.name}
              </div>

              <div
                style={{
                  marginBottom: "14px",
                  color: "#6B7280",
                  textTransform: "capitalize",
                }}
              >
                {place.category.replace("_", " ")}
              </div>

              <button
                onClick={() => {
                  const url =
                    `https://www.google.com/maps/dir/?api=1` +
                    `&origin=${position[0]},${position[1]}` +
                    `&destination=${place.lat},${place.lng}` +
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
      ))}
    </MapContainer>
  );
}