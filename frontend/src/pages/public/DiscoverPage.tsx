import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useAuth } from "../../contexts/AuthContext";

// ✅ Icône Leaflet (fix pour Vite/React)
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function SetViewOnLocation({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 13);
  }, [position, map]);
  return null;
}

// ✅ Activité venant du backend
type ApiActivity = {
  _id: string;
  title: string;
  description: string;
  city: string;
  latitude?: number | null;
  longitude?: number | null;
  durationMin: number;
  coach?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
};

// ✅ Type interne utilisé par Discover (carte + modal)
type ActivityLite = {
  id: string;
  title: string;
  level?: "Débutant" | "Intermédiaire" | "Avancé" | "Tous niveaux";
  city: string;
  coords: [number, number] | null;
  durationMin: number;
  coachName: string;
  price?: string;
  description?: string;
};

const timeSlots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

export default function DiscoverPage() {
  // ✅ Auth (compatible avec ton AuthContext)
  const { isAuthenticated, isLoading } = useAuth();
  const isLoggedIn = isAuthenticated;

  const [position, setPosition] = useState<[number, number] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ✅ Data
  const [activities, setActivities] = useState<ActivityLite[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<ActivityLite | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>(timeSlots[0]);

  // ✅ NEW: participants
  const [participants, setParticipants] = useState<number>(1);

  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // ✅ Base API (ton VITE_API_URL est déjà ".../api")
  const apiBase = useMemo(() => {
    const raw = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    return raw.replace(/\/+$/, ""); // enlève le slash final
  }, []);

  // ✅ Geoloc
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

  // ✅ Fetch activités depuis le backend (public)
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${apiBase}/activities`);
        if (!res.ok) {
          throw new Error("Impossible de charger les activités.");
        }

        const data: ApiActivity[] = await res.json();

        const mapped: ActivityLite[] = data.map((a) => {
          const coachName =
            a.coach?.firstName || a.coach?.lastName
              ? `${a.coach?.firstName || ""} ${a.coach?.lastName || ""}`.trim()
              : "Coach";

          const coords =
            typeof a.latitude === "number" && typeof a.longitude === "number"
              ? ([a.latitude, a.longitude] as [number, number])
              : null;

          return {
            id: a._id,
            title: a.title,
            city: a.city,
            durationMin: a.durationMin,
            coords,
            coachName,
            description: a.description,
            level: "Tous niveaux", // placeholder
            price: "—", // placeholder
          };
        });

        setActivities(mapped);
      } catch (e: any) {
        setError(e.message || "Erreur inconnue.");
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [apiBase]);

  const openBookingModal = (activity: ActivityLite) => {
    setSelectedActivity(activity);
    setSelectedDate("");
    setSelectedTime(timeSlots[0]);
    setParticipants(1);
    setSuccessMsg(null);
    setError(null);
    setIsModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedActivity(null);
    setSelectedDate("");
    setSelectedTime(timeSlots[0]);
    setParticipants(1);
    setSuccessMsg(null);
    setError(null);
  };

  const handleConfirm = () => {
    if (!selectedActivity) return;

    if (!selectedDate) {
      setSuccessMsg(null);
      setError("Veuillez sélectionner une date pour réserver.");
      return;
    }

    if (!participants || participants < 1 || participants > 10) {
      setSuccessMsg(null);
      setError("Veuillez choisir un nombre de participants valide (1 à 10).");
      return;
    }

    // ✅ évite les comportements bizarres pendant le checkAuth (refresh)
    if (isLoading) {
      setSuccessMsg(null);
      setError("Vérification de votre connexion en cours… veuillez réessayer.");
      return;
    }

    // ✅ blocage si pas connecté
    if (!isLoggedIn) {
      setSuccessMsg(null);
      setError("Vous devez être connecté(e) pour finaliser une réservation.");
      return;
    }

    // ✅ Démo front (reservation API plus tard)
    setError(null);
    setSuccessMsg(
      `Réservation confirmée (démo) : "${selectedActivity.title}" le ${selectedDate} à ${selectedTime} pour ${participants} personne(s).`
    );

    setTimeout(() => {
      closeBookingModal();
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">Découvrir les activités autour de vous</h1>
        <p className="text-neutral-600">
          Consultez la carte puis réservez une activité en choisissant une <strong>date</strong>, un{" "}
          <strong>créneau horaire</strong> et le <strong>nombre de participants</strong>.
        </p>
      </div>

      {error && (
        <div className="max-w-3xl mx-auto border border-red-200 bg-red-50 text-red-700 p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      {/* MAP */}
      <div className="w-full h-[60vh] rounded-xl overflow-hidden shadow-lg mb-8">
        <MapContainer
          center={position || [48.8566, 2.3522]}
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

          {/* Markers */}
          {activities
            .filter((a) => a.coords)
            .map((a) => (
              <Marker key={a.id} position={a.coords as [number, number]} icon={markerIcon}>
                <Popup>
                  <div className="space-y-1">
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm">
                      {a.city} • {a.durationMin} min • {a.level || "Tous niveaux"}
                    </div>
                    <div className="text-sm">Par {a.coachName}</div>

                    <button
                      onClick={() => openBookingModal(a)}
                      className="mt-2 inline-flex items-center justify-center px-3 py-2 rounded-md bg-primary-700 text-white hover:bg-primary-600 transition-colors"
                      type="button"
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

      {/* LIST */}
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Activités disponibles</h2>

          {loading ? (
            <p className="text-neutral-600">Chargement...</p>
          ) : activities.length === 0 ? (
            <p className="text-neutral-600">Aucune activité disponible.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activities.map((a) => (
                <div key={a.id} className="bg-white border rounded-xl p-5 shadow-card">
                  <h3 className="font-semibold text-lg mb-1">{a.title}</h3>
                  <p className="text-sm text-neutral-600 mb-2">
                    {a.city} • {a.durationMin} min • {a.level || "Tous niveaux"}
                  </p>
                  <p className="text-sm text-neutral-600 mb-3">Coach : {a.coachName}</p>

                  {a.description && (
                    <p className="text-sm text-neutral-700 mb-4 line-clamp-3">{a.description}</p>
                  )}

                  <button onClick={() => openBookingModal(a)} className="btn-primary w-full" type="button">
                    Réserver (date + heure)
                  </button>

                  {!a.coords && (
                    <p className="text-xs text-neutral-500 mt-3">
                      ⚠️ Localisation non définie (pas de marker sur la carte).
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && selectedActivity && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
        >
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b">
              <h2 id="booking-title" className="text-xl font-bold">
                Réserver : {selectedActivity.title}
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                Choisissez une date, un créneau horaire et le nombre de participants.
              </p>
            </div>

            <div className="p-6 space-y-4">
              {isLoading && (
                <div className="border border-neutral-200 bg-neutral-50 text-neutral-800 p-3 rounded-lg text-sm">
                  Vérification de votre connexion…
                </div>
              )}

              {!isLoading && !isLoggedIn && (
                <div className="border border-amber-200 bg-amber-50 text-amber-800 p-3 rounded-lg text-sm">
                  Vous pouvez préparer votre réservation, mais la confirmation finale nécessite une connexion.
                </div>
              )}

              {successMsg && (
                <div className="border border-green-200 bg-green-50 text-green-800 p-3 rounded-lg">
                  {successMsg}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Créneau horaire</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-100"
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Nombre de participants
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={participants}
                  onChange={(e) => setParticipants(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
                <p className="text-xs text-neutral-500 mt-1">Max 10 (exemple).</p>
              </div>

              <div className="text-sm text-neutral-600">
                <strong>Coach :</strong> {selectedActivity.coachName} <br />
                <strong>Lieu :</strong> {selectedActivity.city} <br />
                <strong>Durée :</strong> {selectedActivity.durationMin} min
              </div>
            </div>

            <div className="p-6 border-t flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button type="button" className="btn-outline" onClick={closeBookingModal}>
                Annuler
              </button>
              <button type="button" className="btn-primary" onClick={handleConfirm}>
                Confirmer la réservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
