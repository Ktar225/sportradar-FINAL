import { useEffect, useState } from "react";

type AdminUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  isBusinessUser: boolean;
  role?: "user" | "business" | "admin";
};

function normalizeBaseUrl(raw: string) {
  // Supprime trailing slash
  let url = (raw || "").trim().replace(/\/+$/, "");
  // Si quelqu’un a mis .../api dans VITE_API_URL, on retire /api pour éviter /api/api/...
  url = url.replace(/\/api$/i, "");
  return url;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      // ✅ Supporte plusieurs noms de token (au cas où)
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("accessToken");

      if (!token) {
        setError("Vous devez être connecté pour accéder à l'espace admin.");
        return;
      }

      const rawBase = import.meta.env.VITE_API_URL || "";
      const baseUrl = normalizeBaseUrl(rawBase);

      const res = await fetch(`${baseUrl}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("Non autorisé : veuillez vous reconnecter.");
        }
        if (res.status === 403) {
          throw new Error("Accès refusé : vous n'êtes pas administrateur.");
        }
        throw new Error("Erreur lors du chargement des utilisateurs.");
      }

      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e?.message || "Erreur inconnue.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Espace Administrateur</h1>
          <p className="text-neutral-600">
            Gestion des utilisateurs (version minimale).
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="px-4 py-2 rounded-lg border border-neutral-300 hover:bg-neutral-50 transition-colors font-medium"
        >
          Recharger
        </button>
      </div>

      {loading && <p className="text-neutral-600">Chargement...</p>}

      {error && (
        <div className="border border-red-200 bg-red-50 text-red-700 p-4 rounded-lg mb-4">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white shadow rounded-xl p-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Nom</th>
                <th>Email</th>
                <th>Type</th>
                <th>Rôle</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b">
                  <td className="py-2">
                    {u.firstName} {u.lastName}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.isBusinessUser ? "Entreprise" : "Utilisateur"}</td>
                  <td>{u.role || (u.isBusinessUser ? "business" : "user")}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="text-neutral-600 mt-4">Aucun utilisateur trouvé.</p>
          )}
        </div>
      )}

      <p className="text-xs text-neutral-500 mt-4">
        * Accès protégé côté backend (403 si non-admin).
      </p>
    </div>
  );
}
