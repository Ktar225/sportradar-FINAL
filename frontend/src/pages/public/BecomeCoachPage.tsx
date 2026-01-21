import { Link } from "react-router-dom";
import {
  Users,
  CalendarCheck,
  TrendingUp,
  MapPin,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function BecomeCoachPage() {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="bg-neutral-50 border-b">
        <div className="container-custom py-14 md:py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-5 text-neutral-900">
              Coach sportif ou association : proposez vos activités sportives locales sur SportRadar
            </h1>

            <p className="text-lg md:text-xl text-neutral-700 mb-8">
              Rejoignez SportRadar pour <strong>gagner en visibilité</strong>, publier vos séances
              (date/heure/lieu) et recevoir des <strong>réservations</strong> facilement.
              Développez votre activité près de chez vous, sans site complexe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn-primary">
                Je m’inscris (coach / association)
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link to="/discover" className="btn-outline">
                Voir les activités côté utilisateurs
              </Link>
            </div>

            <p className="text-sm text-neutral-500 mt-4">
              Déjà inscrit ?{" "}
              <Link to="/login" className="text-primary-700 font-medium hover:underline">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold mb-4">Pourquoi rejoindre SportRadar ?</h2>
            <p className="text-neutral-700">
              SportRadar met en relation des <strong>particuliers</strong> avec des{" "}
              <strong>coachs sportifs</strong> et <strong>associations sportives</strong>.
              Votre objectif : remplir vos séances plus facilement grâce à une présence locale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border rounded-xl p-6 text-center shadow-card">
              <Users className="h-10 w-10 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2">Visibilité locale</h3>
              <p className="text-neutral-700">
                Soyez trouvé par des utilisateurs proches de votre zone et augmentez vos inscriptions.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 text-center shadow-card">
              <CalendarCheck className="h-10 w-10 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2">Réservations simplifiées</h3>
              <p className="text-neutral-700">
                Proposez des créneaux (date/heure) et laissez les sportifs réserver en quelques clics.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 text-center shadow-card">
              <TrendingUp className="h-10 w-10 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2">Développez votre activité</h3>
              <p className="text-neutral-700">
                Attirez de nouveaux clients/adhérents sans investir dans un site ou une pub coûteuse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONCRETE FEATURES */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold mb-4">Fonctionnalités pour coachs et associations</h2>
            <p className="text-neutral-700">
              Ici, on parle de fonctionnalités concrètes : publication, créneaux, réservations et suivi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <ClipboardList className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Publier une activité</h3>
              </div>
              <p className="text-neutral-700">
                Ajoutez un titre, une description, un niveau, une catégorie et les infos importantes.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <CalendarCheck className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Définir des créneaux</h3>
              </div>
              <p className="text-neutral-700">
                Ajoutez une <strong>date</strong> et une <strong>heure</strong> pour chaque séance afin
                que la réservation soit claire.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Localisation</h3>
              </div>
              <p className="text-neutral-700">
                Indiquez un lieu précis pour être proposé aux utilisateurs autour de vous.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <Users className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Suivi des réservations</h3>
              </div>
              <p className="text-neutral-700">
                Visualisez le nombre de participants, les demandes et les inscriptions confirmées.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Croissance</h3>
              </div>
              <p className="text-neutral-700">
                Construisez une communauté locale et augmentez votre taux de remplissage.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="h-6 w-6 text-primary-700" />
                <h3 className="text-xl font-semibold">Confiance</h3>
              </div>
              <p className="text-neutral-700">
                Un espace sécurisé : connexion, gestion de compte et parcours clair.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold mb-4">Comment ça marche ?</h2>
            <p className="text-neutral-700">
              Voici le parcours attendu pour un coach/association (utile aussi pour ton manuel utilisateur).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white border rounded-xl p-6 shadow-card">
              <p className="text-sm text-neutral-500 mb-2">Étape 1</p>
              <h3 className="text-xl font-semibold mb-2">Créer un compte</h3>
              <p className="text-neutral-700">Inscription coach/association en quelques minutes.</p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <p className="text-sm text-neutral-500 mb-2">Étape 2</p>
              <h3 className="text-xl font-semibold mb-2">Publier une activité</h3>
              <p className="text-neutral-700">Titre, description, niveau, catégorie.</p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <p className="text-sm text-neutral-500 mb-2">Étape 3</p>
              <h3 className="text-xl font-semibold mb-2">Ajouter un créneau</h3>
              <p className="text-neutral-700">Date + heure + lieu pour permettre la réservation.</p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <p className="text-sm text-neutral-500 mb-2">Étape 4</p>
              <h3 className="text-xl font-semibold mb-2">Recevoir des réservations</h3>
              <p className="text-neutral-700">Suivi des inscriptions et gestion des participants.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="btn-primary">
              Je m’inscris maintenant
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/discover" className="btn-outline">
              Voir la carte des activités
            </Link>
          </div>
        </div>
      </section>

      {/* MINI FAQ */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold mb-4">FAQ</h2>
            <p className="text-neutral-700">Quelques questions fréquentes (très bon pour le SEO).</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-2">Est-ce réservé aux coachs sportifs ?</h3>
              <p className="text-neutral-700">
                Non, les associations sportives et structures locales peuvent aussi publier des activités.
              </p>
            </div>

            <div className="bg-white border rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-2">
                Comment les utilisateurs réservent une séance ?
              </h3>
              <p className="text-neutral-700">
                Ils choisissent une activité puis sélectionnent un créneau (date/heure) avant de confirmer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16">
        <div className="container-custom">
          <div className="bg-neutral-900 text-white rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-3">Prêt à proposer vos activités sportives ?</h2>
            <p className="text-white/80 mb-6">
              Créez votre compte coach/association et commencez à publier des activités sportives locales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn-primary">
                Créer mon compte coach
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/discover" className="btn-outline-white">
                Découvrir SportRadar
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
