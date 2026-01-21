import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Activity, Mail, Lock, User, Loader2, Building2, Users } from "lucide-react";

type AccountType = "user" | "coach" | "business";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // ✅ Nouveau : type de compte (au lieu d’une simple checkbox)
  const [accountType, setAccountType] = useState<AccountType>("user");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register } = useAuth();
  const navigate = useNavigate();

  const isBusinessUser = accountType === "business";
  const role = accountType; // "user" | "coach" | "business"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Découpe du nom complet en prénom et nom
      const [firstNameRaw, ...lastNameParts] = name.trim().split(" ");
      const firstName = firstNameRaw || (isBusinessUser ? "Entreprise" : "Utilisateur");
      const lastName = lastNameParts.join(" ") || (isBusinessUser ? "SportRadar" : "Client");

      // ✅ On envoie role au backend
      await register(
        {
          firstName,
          lastName,
          email,
          password,
          role, // ✅ AJOUT IMPORTANT
        },
        isBusinessUser
      );

      // ✅ Redirection
      if (role === "business") navigate("/business", { replace: true });
      else if (role === "coach") navigate("/dashboard", { replace: true }); // (on fera un /coach plus tard)
      else navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Erreur d'inscription :", err);
      setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-neutral-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-card">
        <div className="text-center">
          <div className="flex justify-center">
            <Activity className="h-12 w-12 text-primary-500" />
          </div>
          <h2 className="mt-4 text-3xl font-bold text-neutral-800">Inscription</h2>
          <p className="mt-2 text-neutral-600">Créez votre compte SportRadar</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* ✅ Type de compte */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Type de compte
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setAccountType("user")}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition
                    ${
                      accountType === "user"
                        ? "border-primary-700 bg-primary-50 text-primary-800"
                        : "border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                  <User className="h-4 w-4" />
                  Utilisateur
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("coach")}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition
                    ${
                      accountType === "coach"
                        ? "border-primary-700 bg-primary-50 text-primary-800"
                        : "border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                  <Users className="h-4 w-4" />
                  Coach
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("business")}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition
                    ${
                      accountType === "business"
                        ? "border-primary-700 bg-primary-50 text-primary-800"
                        : "border-neutral-300 hover:bg-neutral-50"
                    }`}
                >
                  <Building2 className="h-4 w-4" />
                  Entreprise
                </button>
              </div>

              <p className="text-xs text-neutral-500 mt-2">
                Coach = publier des activités et recevoir des réservations (à venir).
              </p>
            </div>

            {/* Nom complet */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">
                {accountType === "business" ? "Nom de l’entreprise" : "Nom complet"}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  placeholder={
                    accountType === "business"
                      ? "Nom de l’entreprise"
                      : "Jean Dupont"
                  }
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {/* Bouton */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex justify-center items-center"
            >
              {isLoading && <Loader2 className="h-5 w-5 mr-2 animate-spin" />}
              Créer mon compte
            </button>
          </div>

          {/* Lien login */}
          <div className="text-center">
            <p className="text-sm text-neutral-600">
              Déjà inscrit ?{" "}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                Se connecter
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}