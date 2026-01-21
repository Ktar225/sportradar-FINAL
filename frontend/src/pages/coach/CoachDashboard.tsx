import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type Activity = {
  _id: string;
  title: string;
  description: string;
  city: string;
  durationMin: number;
  createdAt?: string;
};

export default function CoachDashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("accessToken");

  const fetchMyActivities = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${apiBase}/activities/coach`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || "Erreur lors du chargement");
      }

      const data = await res.json();
      setActivities(data);
    } catch (e: any) {
      setError(e.message || "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyActivities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const deleteActivity = async (id: string) => {
    if (!confirm("Supprimer cette activité ?")) return;

    try {
      const res = await fetch(`${apiBase}/activities/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || "Suppression impossible");
      }

      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch (e: any) {
      alert(e.message || "Erreur");
    }
  };

  return (
    <div className="container-custom py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Espace Coach</h1>
          <p className="text-neutral-600 mt-2">
            Gérez vos activités publiées (elles apparaissent aussi dans Discover).
          </p>
        </div>

        <Link to="/coach/publish" className="btn-primary">
          + Publier une activité
        </Link>
      </div>

      {loading && <p className="mt-8 text-neutral-600">Chargement...</p>}

      {error && (
        <div className="mt-8 border border-red-200 bg-red-50 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((a) => (
            <div key={a._id} className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-neutral-900">{a.title}</h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    {a.city} • {a.durationMin} min
                  </p>
                </div>

                <button
                  onClick={() => deleteActivity(a._id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Supprimer
                </button>
              </div>

              <p className="text-neutral-700 mt-4">{a.description}</p>
            </div>
          ))}

          {activities.length === 0 && (
            <p className="text-neutral-600">
              Aucune activité publiée pour le moment.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
