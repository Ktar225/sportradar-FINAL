import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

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

type ActivityLite = {
  id: string;
  title: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  city: string;
  coords: [number, number];
  durationMin: number;
  coachName: string;
  price?: string;
};

const timeSlots = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

export default function DiscoverPage() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ✅ Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<ActivityLite | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>(timeSlots[0]);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // ✅ Exemple d’activités (Option A = mock côté front)
  const activities: ActivityLite[] = useMemo(
    () => [
      {
        id: "a1",
        title: "Running collectif",
        level: "Débutant",
        city: "Paris",
        coords: [48.8566, 2.3522],
        durationMin: 60,
        coachName: "Coach Alex",
        price: "Gratuit",
      },
      {
        id: "a2",
        title: "Renforcement musculaire",
        level: "Intermédiaire",
        city: "Paris",
        coords: [48.8606, 2.3376],
        durationMin: 45,
        coachName: "Studio Fit",
        price: "10€",
      },
      {
        id: "a3",
        title: "Yoga en plein air",
        level: "Tous niveaux",
        city: "Paris",
        coords: [48.8462, 2.3371],
        durationMin: 50,
        coachName: "Association Zen",
        price: "8€",
      } as any,
    ],
    []
  );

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

  const openBookingModal = (activity: ActivityLite) => {
    setSelectedActivity(activity);
    setSelectedDate(""); // reset
    setSelectedTime(timeSlots[0]);
    setSuccessMsg(null);
    setIsModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedActivity(null);
  };

  const handleConfirm = () => {
    if (!selectedActivity) return;

    if (!selectedDate) {
      setSuccessMsg(null);
      setError("Veuillez sélectionner une date pour réserver.");
      return;
    }

    // ✅ Option A = démo front
    setError(null);
    setSuccessMsg(
      `Réservation confirmée (démo) : "${selectedActivity.title}" le ${selectedDate} à ${selectedTime}.`
    );

    // auto-close après 1.5s (optionnel)
    setTimeout(() => {
      closeBookingModal();
      setSuccessMsg(null);
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">Découvrir les activités autour de vous</h1>
        <p className="text-neutral-600">
          Consultez la carte puis réservez une activité en choisissant une <strong>date</strong> et un{" "}
          <strong>créneau horaire</strong>.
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

          {/* Markers activités mock */}
          {activities.map((a) => (
            <Marker key={a.id} position={a.coords} icon={markerIcon}>
              <Popup>
                <div className="space-y-1">
                  <div className="font-semibold">{a.title}</div>
                  <div className="text-sm">
                    {a.city} • {a.durationMin} min • {a.level}
                  </div>
                  <div className="text-sm">Par {a.coachName}</div>
                  <button
                    onClick={() => openBookingModal(a)}
                    className="mt-2 inline-flex items-center justify-center px-3 py-2 rounded-md bg-primary-700 text-white hover:bg-primary-800 transition-colors"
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activities.map((a) => (
              <div key={a.id} className="bg-white border rounded-xl p-5 shadow-card">
                <h3 className="font-semibold text-lg mb-1">{a.title}</h3>
                <p className="text-sm text-neutral-600 mb-3">
                  {a.city} • {a.durationMin} min • {a.level}
                </p>
                <p className="text-sm text-neutral-600 mb-4">Coach : {a.coachName}</p>

                <button
                  onClick={() => openBookingModal(a)}
                  className="btn-primary w-full"
                  type="button"
                >
                  Réserver (date + heure)
                </button>
              </div>
            ))}
          </div>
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
                Choisissez une date et un créneau horaire.
              </p>
            </div>

            <div className="p-6 space-y-4">
              {successMsg && (
                <div className="border border-green-200 bg-green-50 text-green-800 p-3 rounded-lg">
                  {successMsg}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Créneau horaire
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-300"
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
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
