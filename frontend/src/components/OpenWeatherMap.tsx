import { useEffect, useState } from 'react';
import axios from 'axios';

export default function OpenWeatherMap() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async (lat: number, lon: number) => {
      try {
        setLoading(true);
        const res = await axios.get('/api/weather', { params: { lat, lon } });
        console.log("weather data from backend:", res.data);
        if (res.data.error) {
          setError(res.data.error + (res.data.details ? `: ${res.data.details}` : ''));
          setWeather(null);
        } else {
          setWeather(res.data);
          setError(null);
        }
      } catch (err) {
        setError("Impossible de charger la météo");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeather(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          fetchWeather(48.8566, 2.3522); // fallback Paris
        }
      );
    } else {
      fetchWeather(48.8566, 2.3522);
    }
  }, []);

  if (loading) return (
    <div className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-sm p-3 rounded-xl animate-pulse">
      <div className="h-4 w-32 bg-gray-300 rounded mb-2"></div>
      <div className="h-4 w-24 bg-gray-300 rounded"></div>
    </div>
  );

  if (error) return (
    <div className="fixed top-6 right-6 z-50 bg-red-100 text-red-800 text-xs p-3 rounded-xl max-w-xs">
      {error}
    </div>
  );

  // Sécurisation de l'accès aux propriétés météo
  if (!weather || !weather.main || !weather.weather || !weather.weather[0]) return null;

  return (
    <div className="fixed top-6 right-6 z-50 max-w-xs w-full">
      <div className="relative p-6 rounded-2xl shadow-2xl bg-cover bg-center text-white border border-white/20"
        style={{ backgroundImage: "url('https://unsplash.it/600/400?image=1043&blur')", boxShadow: "25px 25px 40px 0px rgba(0,0,0,0.33)" }}>
        <h3 className="text-lg font-bold mb-2 flex items-center gap-2 drop-shadow">
          Météo actuelle à {weather.name}
        </h3>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</span>
          <span className="text-xs text-white/70 mb-1 capitalize">{weather.weather[0].description}</span>
        </div>
        <div className="grid grid-cols-1 gap-2 text-xs bg-white/10 rounded-lg p-2 mb-2">
          <div>Ressenti : <span className="font-semibold">{Math.round(weather.main.feels_like)}°C</span></div>
          <div>Vent : <span className="font-semibold">{weather.wind?.speed ?? 'N/A'} km/h</span></div>
          <div>Humidité : <span className="font-semibold">{weather.main.humidity}%</span></div>
        </div>
        <p className="text-[10px] text-right text-white/60 mt-2">Données : OpenWeatherMap</p>
      </div>
    </div>
  );
}