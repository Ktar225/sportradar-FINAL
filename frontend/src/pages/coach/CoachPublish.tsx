import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CoachPublish() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Paris");
  const [durationMin, setDurationMin] = useState(60);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("accessToken");

      if (!token) {
        setError("Vous devez être connecté.");
        return;
      }

      const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

      // ⚠️ ton VITE_API_URL est déjà "http://localhost:5000/api"
      const res = await fetch(`${apiBase}/activities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          city,
          durationMin,
          latitude: null,
          longitude: null,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || "Erreur lors de la publication");
      }

      navigate("/coach", { replace: true });
    } catch (e: any) {
      setError(e.message || "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-custom py-10 max-w-3xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Publier une activité</h1>
          <p className="text-neutral-600 mt-2">
            Renseignez les infos principales. (Date/heure/lieu détaillés = étape suivante)
          </p>
        </div>

        <Link to="/coach" className="btn-outline">
          Retour
        </Link>
      </div>

      {error && (
        <div className="mt-6 border border-red-200 bg-red-50 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Titre
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            placeholder="Ex : Renforcement musculaire"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 min-h-[140px]"
            placeholder="Décrivez l’activité, le niveau, le matériel…"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Ville
            </label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-neutral-300 rounded-lg px-3 py-2"
              placeholder="Ex : Paris"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Durée (minutes)
            </label>
            <input
              type="number"
              min={1}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className="w-full border border-neutral-300 rounded-lg px-3 py-2"
              required
            />
          </div>
        </div>

        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "Publication..." : "Publier"}
        </button>

        <p className="text-xs text-neutral-500">
          Prochaine étape : date/heure/lieu + réservation.
        </p>
      </form>
    </div>
  );
}
