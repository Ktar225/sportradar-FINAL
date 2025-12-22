import { useEffect, useState } from "react";

type Consent = "accepted" | "refused" | null;

export default function CookiesPage() {
  const [consent, setConsent] = useState<Consent>(null);

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent") as Consent;
    setConsent(saved ?? null);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setConsent("accepted");
  };

  const refuse = () => {
    localStorage.setItem("cookie-consent", "refused");
    setConsent("refused");
  };

  const reset = () => {
    localStorage.removeItem("cookie-consent");
    setConsent(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Gestion des cookies</h1>

      <p className="mb-6">
        Vous pouvez accepter ou refuser l’utilisation des cookies. Votre choix est enregistré
        dans votre navigateur.
      </p>

      <div className="p-4 border rounded mb-6">
        <p className="font-semibold mb-2">Statut actuel :</p>
        <p>
          {consent === "accepted" && "✅ Cookies acceptés"}
          {consent === "refused" && "⛔ Cookies refusés"}
          {consent === null && "ℹ️ Aucun choix enregistré"}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={accept} className="px-4 py-2 rounded bg-green-600 text-white font-semibold">
          Accepter
        </button>
        <button onClick={refuse} className="px-4 py-2 rounded bg-gray-700 text-white">
          Refuser
        </button>
        <button onClick={reset} className="px-4 py-2 rounded border">
          Réinitialiser
        </button>
      </div>
    </div>
  );
}
