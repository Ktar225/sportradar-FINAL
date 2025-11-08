import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import {
  MapPin, Calendar, Award, Heart,
  MapIcon, Clock, User, CreditCard
} from 'lucide-react';
import OpenWeatherMap from '@/components/OpenWeatherMap';

export default function HomePage() {
  return (
    <>
      <OpenWeatherMap />

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] overflow-hidden">
        {/* ✅ Vidéo de fond (corrigée pour Vercel) */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Votre navigateur ne prend pas en charge les vidéos HTML5.
        </video>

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
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn bg-white text-primary-700 hover:bg-neutral-100">
                Commencer maintenant
              </Link>
              <Link to="/discover" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10">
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
              <h4 className="text-xl font-semibold mb-2">Activités locales</h4>
              <p className="text-neutral-600">
                Trouvez des activités sportives à proximité de chez vous, adaptées à vos goûts.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-secondary-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Planification intelligente</h4>
              <p className="text-neutral-600">
                Organisez vos activités selon la météo, la qualité de l'air et vos disponibilités.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-accent-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Badge SportZen</h4>
              <p className="text-neutral-600">
                Débloquez des badges et suivez votre progression pour rester motivé.
              </p>
            </div>

            <div className="p-6 bg-neutral-50 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-highlight rounded-full flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Bien-être global</h4>
              <p className="text-neutral-600">
                Améliorez votre santé physique et mentale grâce à des activités adaptées.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* … (tout le reste de ton composant reste inchangé) */}
    </>
  );
}
