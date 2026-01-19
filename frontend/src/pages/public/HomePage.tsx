import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { MapPin, Calendar, Award, Heart, MapIcon, User } from 'lucide-react';
// ❌ import OpenWeatherMap from '@/components/OpenWeatherMap';

export default function HomePage() {
  return (
    <>
      {/* ❌ <OpenWeatherMap /> retiré */}

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] overflow-hidden">
        {/* ✅ Image de fond */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/hero-image.png')" }}
        />
        {/* Overlay sombre */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

        {/* Contenu principal */}
        <div className="relative z-20 container-custom h-full flex items-center">
          <div className="text-white max-w-2xl animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Bougez localement, vivez mieux
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Découvrez des activités sportives près de chez vous, adaptées à vos préférences et aux conditions extérieures.
            </p>

            {/* ✅ CTA harmonisés */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn-primary">
                Commencer maintenant
              </Link>
              <Link to="/discover" className="btn-outline-white">
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Pourquoi SportRadar ?</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Nous révolutionnons la façon dont vous pratiquez le sport en tenant compte de votre environnement et de vos préférences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Activités locales</h3>
              <p className="text-neutral-600">
                Trouvez des activités sportives à proximité de chez vous, adaptées à vos goûts.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Planification intelligente</h3>
              <p className="text-neutral-600">
                Organisez vos activités selon la météo, la qualité de l'air et vos disponibilités.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Badge SportZen</h3>
              <p className="text-neutral-600">
                Débloquez des badges et suivez votre progression pour rester motivé.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-highlight rounded-full flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Bien-être global</h3>
              <p className="text-neutral-600">
                Améliorez votre santé physique et mentale grâce à des activités adaptées.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Comment ça marche ?</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              En quelques étapes simples, commencez à profiter d'activités sportives adaptées à vos besoins.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-primary-200 -translate-y-1/2 z-0" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-primary-500 flex items-center justify-center mb-4 z-10">
                  <User className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Inscription</h3>
                <p className="text-neutral-600">
                  Créez votre compte et renseignez vos préférences sportives.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-primary-500 flex items-center justify-center mb-4 z-10">
                  <MapIcon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Découverte</h3>
                <p className="text-neutral-600">
                  Explorez les activités recommandées selon vos critères.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-primary-500 flex items-center justify-center mb-4 z-10">
                  <Calendar className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Planification</h3>
                <p className="text-neutral-600">
                  Ajoutez des activités à votre calendrier personnel.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-primary-500 flex items-center justify-center mb-4 z-10">
                  <Award className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Progression</h3>
                <p className="text-neutral-600">
                  Suivez vos performances et gagnez des badges.
                </p>
              </div>
            </div>
          </div>

          {/* ✅ CTA de fin de section (optionnel mais conseillé) */}
          <div className="mt-12 text-center">
            <Link to="/discover" className="btn-primary">
              Voir les activités
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
