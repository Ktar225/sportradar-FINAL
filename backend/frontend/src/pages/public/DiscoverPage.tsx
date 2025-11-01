import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Icône par défaut Leaflet fix
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default icon
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = defaultIcon;

const mockActivities = [
  { id: 1, name: 'Yoga en plein air', lat: 48.857, lng: 2.352, description: 'Relaxation et souplesse dans un parc.' },
  { id: 2, name: 'Course à pied', lat: 48.856, lng: 2.35, description: 'Running en groupe chaque matin.' },
  { id: 3, name: 'Boxe loisir', lat: 48.854, lng: 2.348, description: 'Boxe douce pour se défouler.' },
];

export default function DiscoverPage() {
  const [position, setPosition] = useState<[number, number]>([48.8566, 2.3522]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {
        console.warn("Géolocalisation refusée. Position par défaut utilisée.");
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-6">Découvrir les activités autour de vous</h1>

      <MapContainer center={position} zoom={14} scrollWheelZoom className="h-[70vh] rounded-xl shadow-lg">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
        />

        {/* Marqueurs mockés */}
        {mockActivities.map((act) => (
          <Marker key={act.id} position={[act.lat, act.lng]}>
            <Popup>
              <strong>{act.name}</strong><br />
              {act.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
