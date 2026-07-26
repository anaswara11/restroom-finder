import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import Map from "../components/Map";
import { fetchNearbyPlaces } from "../api/overpass";
import type { Place } from "../api/overpass";

export default function Home() {
  const [search, setSearch] = useState("");
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (location) => {
        try {
          const nearbyPlaces = await fetchNearbyPlaces(
            location.coords.latitude,
            location.coords.longitude
          );

          setPlaces(nearbyPlaces);
        } catch (error) {
          console.error(error);
        }

        setLoading(false);
      },
      () => {
        alert("Location permission denied.");
        setLoading(false);
      }
    );
  }, []);

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>

      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Map
          places={places}
          selectedPlace={selectedPlace}
        />

        {loading && (
          <div
            style={{
              position: "absolute",
              top: "90px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 99999,
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              padding: "12px 20px",
              borderRadius: "999px",
              color: "white",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              fontSize: "14px",
            }}
          >
            <div
              style={{
                width: "16px",
                height: "16px",
                border: "2px solid rgba(255,255,255,0.4)",
                borderTop: "2px solid white",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
            Finding nearby places...
          </div>
        )}

        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "90%",
            maxWidth: "650px",
            zIndex: 9999,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "#000000",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderRadius: "999px",
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 10px 30px rgba(37,99,235,0.15)",
              pointerEvents: "auto",
            }}
          >
            <Search
              size={22}
              color="#2563EB"
            />

            <input
              type="text"
              value={search}
              placeholder={
                loading
                  ? "Finding nearby places..."
                  : "Search nearby places..."
              }
              onChange={(e) => {
                setSearch(e.target.value);
                setSelectedPlace(null);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "16px",
                color: "#FFFFFF",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
              }}
            />
          </div>

          {showDropdown &&
            search.length > 0 &&
            filteredPlaces.length > 0 && (
              <div
                style={{
                  marginTop: "12px",
                  background: "white",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
                  pointerEvents: "auto",
                  maxHeight: "400px",
                  overflowY: "auto",
                }}
              >
                {filteredPlaces.map((place) => (
                  <div
                    key={place.id}
                    onClick={() => {
                      setSelectedPlace(place);
                      setSearch(place.name);
                      setShowDropdown(false);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#EFF6FF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "white";
                    }}
                    style={{
                      padding: "14px 20px",
                      cursor: "pointer",
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 500,
                      color: "#1E3A8A",
                      borderBottom: "1px solid #E5E7EB",
                      transition: "0.2s",
                    }}
                  >
                    <div>{place.name}</div>

                    <div
                      style={{
                        fontSize: "13px",
                        color: "#6B7280",
                        marginTop: "4px",
                        textTransform: "capitalize",
                      }}
                    >
                      {place.category.replace("_", " ")}
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>
    </>
  );
}