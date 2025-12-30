import { useEffect, useState } from "react";

type AdminUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  isBusinessUser: boolean;
  role?: "user" | "business" | "admin";
};

export default function AdminDashboard() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem("token"); // ⚠️ adapte si ton token a un autre nom
        if (!token) {
          setError("Vous devez être connecté pour accéder à l'espace admin.");
          setLoading(false);
          return;
        }

        // ⚠️ Si tu as une variable d'env VITE_API_URL, utilise-la
        const baseUrl = import.meta.env.VITE_API_URL || "";
        const res = await fetch(`${baseUrl}/api/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          if (res.status === 403) {
            throw new Error("Accès refusé : vous n'êtes pas administrateur.");
          }
          throw new Error("Erreur lors du chargement des utilisateurs.");
        }

        const data = await res.json();
        setUsers(data);
      } catch (e: any) {
        setError(e.message || "Erreur inconnue.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Espace Administrateur</h1>
      <p className="text-neutral-600 mb-6">
        Gestion des utilisateurs (version minimale).
      </p>

      {loading && (
        <p className="text-neutral-600">Chargement...</p>
      )}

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
