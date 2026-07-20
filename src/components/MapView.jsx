import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const center = [28.1946, 112.9793]; // 长沙市IFS国金中心

function FitBounds({ bounds }) {
  const map = useMap();
  useEffect(() => {
    if (bounds.length > 0) {
      const group = L.featureGroup(bounds.map((b) => L.marker(b)));
      map.fitBounds(group.getBounds().pad(0.15));
    }
  }, [bounds, map]);
  return null;
}

export default function MapView({ cinemas, height = "400px" }) {
  const coords = cinemas.map((c) => [c.lat, c.lng]);

  return (
    <div style={{ height, borderRadius: 12, overflow: "hidden", border: "1px solid var(--color-border)" }}>
      <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds bounds={coords} />
        {cinemas.map((cinema) => (
          <Marker key={cinema.id} position={[cinema.lat, cinema.lng]}>
            <Popup>
              <div style={{ fontSize: 13, maxWidth: 220 }}>
                <strong style={{ fontSize: 14 }}>{cinema.name}</strong>
                <p style={{ margin: "4px 0", color: "#666", fontSize: 12 }}>{cinema.address}</p>
                <p style={{ margin: "4px 0", color: "#e54847", fontWeight: 700, fontSize: 14 }}>
                  {cinema.todayPrice} <span style={{ fontWeight: 400, color: "#999", fontSize: 12 }}>起</span>
                </p>
                <p style={{ margin: "4px 0", color: "#f5a623", fontSize: 12 }}>评分: {cinema.rating}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
