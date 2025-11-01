import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Calendar, Clock, Loader2 } from "lucide-react";
import api from "@/services/API";

type Activity = {
  _id: string;
  name: string;
  date: string;
  time: string;
  duration?: string;
};

type WeatherForecast = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
};

export default function UserDashboard() {
  const { user } = useAuth();
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger la météo
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FParis`
        );
        const data = await res.json();
        setForecast(data.daily);
      } catch (err) {
        console.error("Erreur API météo :", err);
      }
    };
    fetchWeather();
  }, []);

  // Charger les activités de l’utilisateur
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await api.getActivities();
        setActivities(response.data);
      } catch (err) {
        console.error("Erreur lors du chargement des activités :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-12 w-12 text-primary-500" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">Bienvenue, {user?.firstName}</h1>

      {/* Bloc météo */}
      {forecast && (
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold mb-4">Prévisions météo</h2>
          <div className="flex space-x-4 overflow-x-auto">
            {forecast.time.map((day, i) => (
              <div
                key={day}
                className="flex-shrink-0 bg-neutral-50 border p-4 rounded-lg text-center w-40"
              >
                <p className="font-medium">
                  {new Date(day).toLocaleDateString("fr-FR", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                </p>
                <div className="my-2">
                  {forecast.precipitation_probability_max[i] > 80
                    ? "❌"
                    : forecast.precipitation_probability_max[i] > 50
                    ? "⚠️"
                    : "☀️"}
                </div>
                <p>
                  {forecast.temperature_2m_min[i]}°C /{" "}
                  {forecast.temperature_2m_max[i]}°C
                </p>
                <p className="text-sm text-neutral-500">
                  {forecast.precipitation_probability_max[i]}% pluie
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bloc planning */}
      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="text-lg font-semibold mb-4">Planning hebdomadaire</h2>

        {activities.length === 0 ? (
          <p className="text-neutral-500 text-center">
            Aucune activité planifiée pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity._id}
                className="flex justify-between items-center border rounded-lg p-3 bg-neutral-50"
              >
                <div>
                  <h4 className="font-semibold">{activity.name}</h4>
                  <p className="text-sm text-neutral-500 flex items-center gap-2">
                    <Calendar size={14} />
                    {activity.date || "Date non définie"}{" "}
                    <Clock size={14} />
                    {activity.time || "Heure non définie"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
