import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type CoachActivity = {
  _id: string;
  name: string;
  description?: string;
  type?: string;
  date?: string | null;
  time?: string | null;
  duration?: string | null;
  createdAt?: string;
};

export default function CoachDashboard() {
  const [activities, setActivities] = useState<CoachActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const loadActivities = async () => {
    try {
      setLoading(true);
      setError(null);

      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("accessToken");

      if (!token) {
        setError("Vous devez être connecté.");
        setLoading(false);
        return;
      }

      const res = await fetch(`${baseUrl}/activities`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || data?.message || "Impossible de charger vos activités.");
      }

      const data = await res.json();
      setActivities(data);
    } catch (e: any) {
      setError(e.message || "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  };

  const deleteActivity = async (id: string) => {
    if (!confirm("Supprimer cette activité ?")) return;

    try {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("accessToken");

      if (!token) throw new Error("Token manquant.");

      const res = await fetch(`${baseUrl}/activities/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || data?.message || "Suppression impossible.");
      }

      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch (e: any) {
      alert(e.message || "Erreur suppression.");
    }
  };

  useEffect(() => {
    loadActivities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container-custom py-10">
      <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Espace Coach</h1>
          <p className="text-neutral-600 mt-2">Gérez vos activités publiées.</p>
        </div>

        <div className="flex gap-3">
          <Link to="/coach/publish" className="btn-primary">
            Publier une activité
          </Link>
          <Link to="/discover" className="btn-outline">
            Voir Discover
          </Link>
        </div>
      </div>

      {loading && <p className="mt-8 text-neutral-600">Chargement…</p>}

      {error && (
        <div className="mt-8 border border-red-200 bg-red-50 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Mes activités publiées</h2>

          {activities.length === 0 ? (
            <div className="card p-6">
              <p className="text-neutral-700">
                Aucune activité publiée. Clique sur “Publier une activité”.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activities.map((a) => (
                <div key={a._id} className="card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">{a.name}</h3>
                      {a.description && (
                        <p className="text-neutral-700 mt-2">{a.description}</p>
                      )}

                      <div className="text-sm text-neutral-500 mt-3 space-y-1">
                        {(a.date || a.time) && (
                          <div>
                            {a.date ? `Date: ${a.date}` : ""}{" "}
                            {a.time ? `• Heure: ${a.time}` : ""}
                          </div>
                        )}
                        {a.duration && <div>Durée: {a.duration}</div>}
                        {a.type && <div>Type: {a.type}</div>}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteActivity(a._id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button onClick={loadActivities} className="btn-outline mt-8">
            Rafraîchir
          </button>
        </div>
      )}
    </div>
  );
}
