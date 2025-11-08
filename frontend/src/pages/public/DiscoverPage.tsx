import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// 🔹 Icône personnalisée pour le marqueur
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function SetViewOnLocation({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, 13);
    }
  }, [position, map]);
  return null;
}

export default function DiscoverPage() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("La géolocalisation n'est pas supportée par votre navigateur.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
      },
      (err) => {
        console.error("Erreur de géolocalisation :", err);
        setError("Impossible d'obtenir votre position.");
      }
    );
  }, []);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">
        Découvrir les activités autour de vous
      </h1>

      {error && (
        <p className="text-red-500 mb-3">{error}</p>
      )}

      <div className="w-full h-[80vh] rounded-xl overflow-hidden shadow-lg">
        <MapContainer
          center={position || [48.8566, 2.3522]} // par défaut : Paris
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {position && (
            <Marker position={position} icon={markerIcon}>
              <Popup>Vous êtes ici 📍</Popup>
            </Marker>
          )}

          <SetViewOnLocation position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
