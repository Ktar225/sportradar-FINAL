import { Link } from "react-router-dom";

export default function CoachDashboard() {
  return (
    <div className="container-custom py-10">
      <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Espace Coach</h1>
          <p className="text-neutral-600 mt-2">
            Gérez vos activités : publication, créneaux et réservations.
          </p>
        </div>

        <div className="flex gap-3">
          <Link to="/coach/publish" className="btn-primary">
            Publier une activité
          </Link>
          <Link to="/discover" className="btn-outline">
            Voir la carte
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-2">Mes activités</h2>
          <p className="text-neutral-700">
            (À venir) Liste de vos activités publiées.
          </p>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-2">Réservations</h2>
          <p className="text-neutral-700">
            (À venir) Suivi des réservations et participants.
          </p>
        </div>
      </div>
    </div>
  );
}
