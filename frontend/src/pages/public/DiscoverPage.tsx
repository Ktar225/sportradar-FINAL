import { useEffect, useState } from "react";

type Activity = {
  _id: string;
  title: string;
  description: string;
  city: string;
  durationMin: number;
  coach?: {
    firstName?: string;
    lastName?: string;
  };
};

export default function DiscoverPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch(`${apiBase}/activities`);
        const data = await res.json();
        setActivities(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [apiBase]);

  return (
    <div className="container-custom py-10">
      <h1 className="text-3xl font-bold text-neutral-900 mb-2">Découvrir</h1>
      <p className="text-neutral-600 mb-8">
        Retrouvez les activités proposées par les coachs et associations.
      </p>

      {loading && <p className="text-neutral-600">Chargement...</p>}

      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((a) => (
            <div key={a._id} className="card p-6">
              <h2 className="text-xl font-semibold text-neutral-900">{a.title}</h2>

              <p className="text-sm text-neutral-500 mt-1">
                {a.city} • {a.durationMin} min •{" "}
                {a.coach
                  ? `${a.coach.firstName || ""} ${a.coach.lastName || ""}`.trim()
                  : "Coach"}
              </p>

              <p className="text-neutral-700 mt-4">{a.description}</p>

              <button className="btn-outline mt-5 w-full" type="button">
                Réserver (à venir)
              </button>
            </div>
          ))}

          {activities.length === 0 && (
            <p className="text-neutral-600">Aucune activité disponible.</p>
          )}
        </div>
      )}
    </div>
  );
}
