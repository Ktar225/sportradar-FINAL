import { useEffect, useState } from "react";
import axios from "axios";
import { PlusCircle, Trash2, Pencil, Loader2 } from "lucide-react";

interface Challenge {
  _id: string;
  name: string;
  description: string;
  goal: number;
  unit: string;
  startDate: string;
  endDate: string;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export default function BusinessChallenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(false);

  // États pour création
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [goal, setGoal] = useState<number>(0);
  const [unit, setUnit] = useState("steps");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // États pour modification
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  const token = localStorage.getItem("token");
  if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

  // Charger tous les défis
  const fetchChallenges = async () => {
    const res = await api.get("/challenges");
    setChallenges(res.data);
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  // Créer ou modifier un défi
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const body = { name, description, goal, unit, startDate, endDate };

      if (editMode && currentId) {
        await api.put(`/challenges/${currentId}`, body);
      } else {
        await api.post("/challenges", body);
      }

      await fetchChallenges();
      resetForm();
    } catch (err) {
      console.error("Erreur création/modification défi :", err);
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un défi
  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce défi ?")) return;
    await api.delete(`/challenges/${id}`);
    setChallenges(challenges.filter((c) => c._id !== id));
  };

  // Préparer la modification
  const handleEdit = (challenge: Challenge) => {
    setEditMode(true);
    setCurrentId(challenge._id);
    setName(challenge.name);
    setDescription(challenge.description);
    setGoal(challenge.goal);
    setUnit(challenge.unit);
    setStartDate(challenge.startDate.split("T")[0]);
    setEndDate(challenge.endDate.split("T")[0]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setEditMode(false);
    setCurrentId(null);
    setName("");
    setDescription("");
    setGoal(0);
    setUnit("steps");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-[#424242] mb-6">
        {editMode ? "Modifier un défi" : "Créer un défi"}
      </h1>

      {/* Formulaire de création/modification */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-5 mb-6 space-y-4"
      >
        <input
          type="text"
          placeholder="Nom du défi"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        />

        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Objectif"
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="steps">Pas</option>
            <option value="km">Kilomètres</option>
            <option value="hours">Heures</option>
            <option value="activities">Activités</option>
          </select>
        </div>

        <div className="flex gap-3">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="animate-spin h-4 w-4 mr-2" />
            ) : editMode ? (
              "Mettre à jour"
            ) : (
              "Créer"
            )}
          </button>

          {editMode && (
            <button
              type="button"
              onClick={resetForm}
              className="border px-4 py-2 rounded text-gray-600 hover:bg-gray-100"
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Liste des défis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map((challenge) => (
          <div
            key={challenge._id}
            className="bg-white rounded-lg shadow p-5 relative"
          >
            <h3 className="text-lg font-semibold mb-1">{challenge.name}</h3>
            <p className="text-sm text-gray-600 mb-2">
              {challenge.description || "Aucune description"}
            </p>
            <p className="text-sm text-gray-700 mb-2">
              🎯 Objectif : {challenge.goal} {challenge.unit}
            </p>
            <p className="text-sm text-gray-700 mb-4">
              📅 Du {new Date(challenge.startDate).toLocaleDateString()} au{" "}
              {new Date(challenge.endDate).toLocaleDateString()}
            </p>

            <div className="flex gap-2 absolute top-3 right-3">
              <button
                onClick={() => handleEdit(challenge)}
                className="text-blue-500 hover:text-blue-700"
              >
                <Pencil className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleDelete(challenge._id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
