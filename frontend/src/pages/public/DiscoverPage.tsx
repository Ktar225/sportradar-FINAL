import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { activities } from "../../utils/activities";

// 🔹 Icône personnalisée pour le marqueur utilisateur
const userIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// 🔹 Icône pour les activités (on garde le même, c'est ok pour rattrapage)
const activityIcon = new L.Icon({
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

  const fallbackCenter: [number, number] = [48.8566, 2.3522]; // Paris par défaut
  const center = position || fallbackCenter;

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
        setError("Impossible d'obtenir votre position. La carte est centrée sur Paris.");
      }
    );
  }, []);

  // Données mock (plus tard tu pourras les remplacer par un fetch backend)
  const list = useMemo(() => activities, []);

  const handleReserve = (activityId: number) => {
    // Version simple pour rattrapage : action visible
    alert(`Réservation demandée pour l'activité #${activityId} ✅`);
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Découvrir les activités autour de vous
        </h1>
        <p className="text-neutral-600 mb-6 text-center">
          Consultez les activités sur la carte et réservez en un clic.
        </p>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Carte */}
          <div className="lg:col-span-2 w-full h-[70vh] rounded-xl overflow-hidden shadow-lg">
            <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Position utilisateur */}
              {position && (
                <Marker position={position} icon={userIcon}>
                  <Popup>Vous êtes ici 📍</Popup>
                </Marker>
              )}

              {/* Activités */}
              {list.map((a) => (
                <Marker key={a.id} position={[a.lat, a.lng]} icon={activityIcon}>
                  <Popup>
                    <div className="space-y-1">
                      <div className="font-semibold">{a.title}</div>
                      <div className="text-sm">
                        {a.sport} • {a.city}
                      </div>
                      <div className="text-sm">{a.address}</div>
                      <div className="text-sm">Coach : {a.coachName}</div>
                      <div className="text-sm font-semibold">{a.price}€</div>
                      <button
                        onClick={() => handleReserve(a.id)}
                        style={{
                          marginTop: 8,
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        Réserver
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}

              <SetViewOnLocation position={position} />
            </MapContainer>
          </div>

          {/* Liste activités */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h2 className="text-lg font-semibold mb-3">Activités disponibles</h2>

              <div className="space-y-3">
                {list.map((a) => (
                  <div key={a.id} className="border rounded-lg p-3">
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm text-neutral-600">
                      {a.sport} • {a.city}
                    </div>
                    <div className="text-sm text-neutral-600">{a.address}</div>
                    <div className="text-sm text-neutral-600">Coach : {a.coachName}</div>
                    <div className="text-sm font-semibold mt-1">{a.price}€</div>

                    <button
                      onClick={() => handleReserve(a.id)}
                      className="mt-3 w-full bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-500 transition-colors"
                    >
                      Réserver
                    </button>
                  </div>
                ))}
              </div>

              <p className="text-xs text-neutral-500 mt-4">
                * Données de démonstration (mock) pour le rattrapage.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
