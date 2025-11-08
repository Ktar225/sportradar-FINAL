import { useState, useEffect } from "react";
import axios from "axios";
import { UserPlus, Search, CheckCircle2, BadgeCheck, X } from "lucide-react";

interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  activitiesCompleted?: number;
  badgesEarned?: number;
  status?: "active" | "inactive";
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export default function BusinessEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // 🔹 Charger les employés depuis MongoDB
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token)
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const res = await api.get("/business/employees");
      setEmployees(res.data);
    } catch (err: any) {
      console.error("Erreur récupération employés :", err.response?.data || err.message);
      setError("Impossible de charger les employés.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 🔹 Filtrage
  const filteredEmployees = employees.filter(
    (e) =>
      e.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      e.lastName?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase())
  );

  // 🔹 Ajouter un employé
  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const token = localStorage.getItem("token");
      if (token)
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const res = await api.post(
        "/business/employees",
        { firstName, lastName, email },
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccess(`✅ Employé ajouté : ${res.data.user.firstName}`);
      setEmployees((prev) => [...prev, res.data.user]);
      setIsModalOpen(false);
      setFirstName("");
      setLastName("");
      setEmail("");
    } catch (err: any) {
      const msg =
        err.response?.data?.msg ||
        err.response?.data?.message ||
        "Erreur lors de l'ajout.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#424242]">Employés inscrits</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-[#00BCD4] text-white rounded hover:bg-[#00ACC1]"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Ajouter un employé
        </button>
      </div>

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Rechercher un employé..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-[#00BCD4] focus:border-[#00BCD4]"
        />
      </div>

      <div className="bg-white rounded-xl shadow divide-y">
        {filteredEmployees.map((e) => (
          <div key={e._id} className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#00BCD4] font-bold">
              {e.firstName?.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-semibold">
                {e.firstName} {e.lastName}
              </p>
              <p className="text-sm text-neutral-500">{e.email}</p>
            </div>
            <div className="text-sm text-neutral-700">
              <CheckCircle2 className="inline w-4 h-4 mr-1 text-[#4CAF50]" />
              {e.activitiesCompleted ?? 0} activités
            </div>
            <div className="text-sm text-neutral-700">
              <BadgeCheck className="inline w-4 h-4 mr-1 text-[#FF9800]" />
              {e.badgesEarned ?? 0} badges
            </div>
            <div>
              <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-800">
                Actif
              </span>
            </div>
          </div>
        ))}
        {filteredEmployees.length === 0 && (
          <div className="text-center text-neutral-500 p-6">
            Aucun employé trouvé.
          </div>
        )}
      </div>

      {/* Modal ajout employé */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4">Ajouter un employé</h2>

            {error && (
              <div className="text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded text-sm mb-3">
                {error}
              </div>
            )}
            {success && (
              <div className="text-green-700 bg-green-50 border border-green-200 px-3 py-2 rounded text-sm mb-3">
                {success}
              </div>
            )}

            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Prénom
                </label>
                <input
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Nom
                </label>
                <input
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 border rounded-lg py-2 text-neutral-700 hover:bg-neutral-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#00BCD4] text-white rounded-lg py-2 hover:bg-[#00ACC1]"
                >
                  {loading ? "Ajout..." : "Ajouter"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
