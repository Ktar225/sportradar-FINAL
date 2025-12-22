import { Link } from "react-router-dom";
import { Users, CalendarCheck, TrendingUp } from "lucide-react";

export default function BecomeCoachPage() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">
        Vous êtes coach sportif ou association ?
      </h1>

      <p className="text-lg text-neutral-700 mb-8 max-w-3xl">
        Rejoignez SportRadar pour gagner en visibilité, publier vos activités et
        recevoir des réservations. Gérez votre planning simplement et touchez
        de nouveaux sportifs près de chez vous.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="border rounded-xl p-6 text-center">
          <Users className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Visibilité locale</h2>
          <p className="text-neutral-600">
            Soyez trouvé facilement par des utilisateurs près de votre zone.
          </p>
        </div>

        <div className="border rounded-xl p-6 text-center">
          <CalendarCheck className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Réservations simplifiées</h2>
          <p className="text-neutral-600">
            Centralisez les demandes et organisez votre planning sans friction.
          </p>
        </div>

        <div className="border rounded-xl p-6 text-center">
          <TrendingUp className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Développez votre activité</h2>
          <p className="text-neutral-600">
            Attirez de nouveaux clients sans investir dans un site complexe.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/register"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors text-center"
        >
          Je m’inscris en tant que coach / association
        </Link>

        <Link
          to="/discover"
          className="inline-block border border-neutral-300 px-6 py-3 rounded-lg font-semibold hover:bg-neutral-50 transition-colors text-center"
        >
          Voir les activités côté utilisateurs
        </Link>
      </div>
    </div>
  );
}
