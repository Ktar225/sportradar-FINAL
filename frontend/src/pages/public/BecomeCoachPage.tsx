import { Link } from "react-router-dom";
import { Users, CalendarCheck, TrendingUp } from "lucide-react";

export default function BecomeCoachPage() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* ✅ H1 unique */}
      <h1 className="text-4xl font-bold mb-6">
        Coach sportif ou association : proposez vos activités sportives locales sur SportRadar
      </h1>

      {/* ✅ Intro SEO */}
      <p className="text-lg text-neutral-700 mb-10 max-w-3xl">
        SportRadar est une plateforme dédiée aux coachs sportifs indépendants et aux associations sportives
        souhaitant gagner en visibilité locale. Publiez facilement vos activités sportives, définissez des
        créneaux (date, heure, lieu) et recevez des réservations en ligne de la part d’utilisateurs proches
        de chez vous.
      </p>

      {/* ✅ Cartes (bénéfices) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="border rounded-xl p-6 text-center bg-white">
          <Users className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Visibilité locale</h2>
          <p className="text-neutral-600">
            Soyez trouvé facilement par des utilisateurs près de votre zone.
          </p>
        </div>

        <div className="border rounded-xl p-6 text-center bg-white">
          <CalendarCheck className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Réservations simplifiées</h2>
          <p className="text-neutral-600">
            Centralisez les demandes et organisez votre planning sans friction.
          </p>
        </div>

        <div className="border rounded-xl p-6 text-center bg-white">
          <TrendingUp className="h-10 w-10 mx-auto mb-4 text-primary-600" />
          <h2 className="text-xl font-semibold mb-2">Développez votre activité</h2>
          <p className="text-neutral-600">
            Attirez de nouveaux clients sans investir dans un site complexe.
          </p>
        </div>
      </div>

      {/* ✅ Sections SEO (H2) */}
      <section className="space-y-10">
        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Pourquoi publier vos activités sportives sur SportRadar ?
          </h2>
          <p className="text-neutral-700 max-w-4xl">
            Contrairement aux réseaux sociaux ou aux sites généralistes, SportRadar est pensé
            spécifiquement pour la mise en relation entre sportifs et professionnels du sport.
            La plateforme met en avant vos activités locales auprès d’utilisateurs réellement
            intéressés, en fonction de leur localisation, de leurs préférences et de leur disponibilité.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Une solution simple pour gérer vos réservations sportives
          </h2>
          <p className="text-neutral-700 max-w-4xl">
            En tant que coach ou association, vous pouvez publier vos séances sportives en précisant
            la date, l’horaire et le lieu de l’activité. Les utilisateurs peuvent ensuite réserver
            directement en ligne, ce qui vous permet de centraliser les demandes et de gérer votre
            planning plus efficacement.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            Comment fonctionne la publication d’une activité sportive ?
          </h2>
          <ul className="list-disc pl-6 text-neutral-700 space-y-2">
            <li>Création d’un compte coach ou association</li>
            <li>Publication d’une activité sportive avec description, lieu, date et créneau horaire</li>
            <li>Mise en ligne de l’activité sur la plateforme SportRadar</li>
            <li>Réception des réservations des utilisateurs</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3">
            À qui s’adresse SportRadar ?
          </h2>
          <p className="text-neutral-700 max-w-4xl">
            SportRadar s’adresse aux coachs sportifs indépendants, aux associations sportives locales
            et aux clubs souhaitant proposer des activités accessibles à un public de proximité,
            sans avoir à créer ou gérer un site internet complexe.
          </p>
        </div>
      </section>

      {/* ✅ CTA */}
      <div className="flex flex-col sm:flex-row gap-4 mt-12">
        <Link to="/register" className="btn-primary text-center">
          Je m’inscris en tant que coach / association
        </Link>

        <Link to="/discover" className="btn-outline text-center">
          Voir les activités côté utilisateurs
        </Link>
      </div>
    </div>
  );
}
