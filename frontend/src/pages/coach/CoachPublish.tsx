import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CoachPublish() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("accessToken");

      if (!token) {
        setError("Vous devez être connecté pour publier une activité.");
        setIsLoading(false);
        return;
      }

      // ✅ VITE_API_URL = "http://localhost:5000/api" (chez toi)
      const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${baseUrl}/activities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.msg || data?.message || "Erreur lors de la publication.");
      }

      setSuccess("Activité publiée avec succès ✅");
      // ✅ petite redirection vers l’espace coach
      setTimeout(() => navigate("/coach", { replace: true }), 400);
    } catch (err: any) {
      setError(err?.message || "Erreur inconnue.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-custom py-10 max-w-3xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Publier une activité</h1>
          <p className="text-neutral-600 mt-2">
            Renseignez les informations principales (on ajoutera date/heure/lieu ensuite).
          </p>
        </div>

        <Link to="/coach" className="btn-outline">
          Retour
        </Link>
      </div>

      {/* ✅ feedback */}
      {error && (
        <div className="mt-6 border border-red-200 bg-red-50 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}
      {success && (
        <div className="mt-6 border border-green-200 bg-green-50 text-green-700 p-3 rounded-lg">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Titre</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            placeholder="Ex : Renforcement musculaire"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 min-h-[120px]"
            placeholder="Décrivez l’activité, le niveau, le matériel…"
            required
            disabled={isLoading}
          />
        </div>

        <button className="btn-primary w-full" type="submit" disabled={isLoading}>
          {isLoading ? "Publication..." : "Publier l’activité"}
        </button>

        <p className="text-xs text-neutral-500">
          Prochaine étape : date/heure/lieu + réservation + enregistrement en base.
        </p>
      </form>
    </div>
  );
}