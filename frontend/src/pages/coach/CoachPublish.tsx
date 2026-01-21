import { Link } from "react-router-dom";
import { useState } from "react";

export default function CoachPublish() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ✅ plus tard on fera l'appel API POST /api/activities
    alert("Activité (placeholder) : " + title);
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

      <form onSubmit={handleSubmit} className="mt-8 card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">Titre</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-neutral-300 rounded-lg px-3 py-2"
            placeholder="Ex : Renforcement musculaire"
            required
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
          />
        </div>

        <button className="btn-primary w-full" type="submit">
          Publier (placeholder)
        </button>

        <p className="text-xs text-neutral-500">
          Prochaine étape : date/heure/lieu + réservation + enregistrement en base.
        </p>
      </form>
    </div>
  );
}
