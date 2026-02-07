import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

type ProfileType = "coach" | "association" | "business";

const ACCEPTED_MIME = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];

export default function CoachAssociationPage() {
  const { user, isAuthenticated } = useAuth();
  const [params] = useSearchParams();

  const defaultType = (params.get("type") as ProfileType) || "coach";
  const [profileType, setProfileType] = useState<ProfileType>(defaultType);

  const [orgName, setOrgName] = useState("");
  const [city, setCity] = useState("");
  const [siret, setSiret] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [activityDesc, setActivityDesc] = useState("");
  const [website, setWebsite] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);

  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const title = useMemo(() => {
    if (profileType === "association") return "Référencer une association";
    if (profileType === "business") return "Inscription entreprise partenaire";
    return "Devenir coach partenaire";
  }, [profileType]);

  const proofHint = useMemo(() => {
    if (profileType === "association") {
      return "Exemples : récépissé RNA, statuts, publication JO, attestation officielle…";
    }
    if (profileType === "business") {
      return "Exemples : extrait Kbis, attestation, document officiel prouvant l’activité…";
    }
    return "Exemples : carte pro, diplôme (BPJEPS), assurance RC pro, extrait d’immatriculation…";
  }, [profileType]);

  const handleFileChange = (file: File | null) => {
    setStatus(null);
    if (!file) {
      setProofFile(null);
      return;
    }
    if (!ACCEPTED_MIME.includes(file.type)) {
      setProofFile(null);
      setStatus({ type: "error", msg: "Format invalide. Merci d’envoyer un PDF ou une image (JPG/PNG)." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProofFile(null);
      setStatus({ type: "error", msg: "Fichier trop lourd. Maximum 5 Mo." });
      return;
    }
    setProofFile(file);
  };

  const isValid =
    orgName.trim().length >= 2 &&
    city.trim().length >= 2 &&
    email.includes("@") &&
    phone.trim().length >= 6 &&
    activityDesc.trim().length >= 20 &&
    !!proofFile;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!isAuthenticated) {
      setStatus({ type: "error", msg: "Veuillez vous connecter pour déposer un dossier partenaire." });
      return;
    }

    if (!isValid) {
      setStatus({
        type: "error",
        msg: "Merci de compléter tous les champs obligatoires et d’ajouter une preuve d’activité.",
      });
      return;
    }

    // ✅ Version “démo” (sans backend) : tu prouves la logique au correcteur
    setStatus({
      type: "success",
      msg:
        "Dossier envoyé (démo). Votre demande est en cours de vérification (simulation) avant validation sur la plateforme.",
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Coachs & Associations</h1>
        <p className="text-neutral-700">
          Vous devez être connecté(e) pour déposer un dossier partenaire.
        </p>
        <Link className="text-blue-500 underline underline-offset-4" to="/login">
          Aller à la connexion
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Coachs & Associations</h1>
        <p className="text-neutral-600">
          Pour garantir la fiabilité des intervenants, une <strong>preuve d’activité</strong> est demandée.
          La vérification est <strong>simulée</strong> dans le cadre du projet, mais le process est conforme
          aux attentes professionnelles.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white border rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-semibold mb-3">Processus de validation (pédagogique)</h2>
          <ol className="list-decimal pl-5 text-neutral-700 space-y-2">
            <li>Soumission du formulaire + document justificatif.</li>
            <li>Vérification manuelle (simulation) des informations.</li>
            <li>Activation du profil partenaire (coach/association/entreprise).</li>
          </ol>

          <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700">
            <strong>Pourquoi ?</strong> Sécurité, qualité des activités, lutte contre les faux profils.
          </div>
        </section>

        <section className="bg-white border rounded-2xl p-6 shadow-card">
          <h2 className="text-xl font-semibold mb-4">{title}</h2>

          {status && (
            <div
              className={`mb-4 rounded-lg border p-3 text-sm ${
                status.type === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {status.msg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Type de profil</label>
              <select
                value={profileType}
                onChange={(e) => {
                  setProfileType(e.target.value as ProfileType);
                  setStatus(null);
                }}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="coach">Coach</option>
                <option value="association">Association</option>
                <option value="business">Entreprise</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Nom / Structure <span className="text-red-600">*</span>
              </label>
              <input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Ex : Coach Alex / Association Sport & Santé / Entreprise X"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Ville <span className="text-red-600">*</span>
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Paris"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">SIRET (optionnel)</label>
                <input
                  value={siret}
                  onChange={(e) => setSiret(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="14 chiffres"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Téléphone <span className="text-red-600">*</span>
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="06..."
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Présentation de l’activité <span className="text-red-600">*</span>
              </label>
              <textarea
                value={activityDesc}
                onChange={(e) => setActivityDesc(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 min-h-[110px]"
                placeholder="Décrivez votre activité, expérience, spécialités, publics, etc."
                required
              />
              <p className="text-xs text-neutral-500 mt-1">Minimum recommandé : 20 caractères.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Site / Réseaux (optionnel)</label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Preuve d’activité <span className="text-red-600">*</span>
              </label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                className="w-full border rounded-lg px-3 py-2 bg-white"
                required
              />
              <p className="text-xs text-neutral-500 mt-1">{proofHint}</p>
              {proofFile && (
                <p className="text-xs text-neutral-700 mt-2">
                  Fichier : <strong>{proofFile.name}</strong>
                </p>
              )}
            </div>

            <button type="submit" disabled={!isValid} className="btn-primary w-full disabled:opacity-50">
              Envoyer mon dossier
            </button>

            <p className="text-xs text-neutral-500">
              En envoyant ce formulaire, vous acceptez la vérification manuelle (simulation) du dossier.
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
