import { Search } from "lucide-react";
import { useState } from "react";
import Map from "../components/Map";
import { restrooms } from "../data/restrooms";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedRestroom, setSelectedRestroom] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredRestrooms = restrooms.filter((restroom) =>
    restroom.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Map selectedRestroom={selectedRestroom} />

      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          maxWidth: "650px",
          zIndex: 99999,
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
          <Search size={22} color="#2563EB" />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedRestroom(null);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search nearby public restrooms..."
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

        {showDropdown && search.length > 0 && filteredRestrooms.length > 0 && (
          <div
            style={{
              marginTop: "12px",
              background: "white",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
              pointerEvents: "auto",
            }}
          >
            {filteredRestrooms.map((restroom) => (
              <div
                key={restroom.id}
                onClick={() => {
                  setSelectedRestroom(restroom);
                  setSearch(restroom.name);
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
                {restroom.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
