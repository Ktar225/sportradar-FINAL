import { useEffect, useState } from "react";
import axios from "axios";
import { Users, TrendingUp, Calendar, Star, ChevronRight, Activity } from "lucide-react";

export default function BusinessDashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        const res = await api.get("/businessDashboard");
        setData(res.data);
      } catch (err) {
        console.error("Erreur récupération du tableau de bord :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Chargement des données...</p>;
  }

  if (!data) {
    return <p className="text-center mt-10 text-red-500">Impossible de charger les données.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Tableau de bord entreprise</h1>
        <p className="text-neutral-600">Vue d’ensemble de votre activité</p>
      </div>

      {/* 🔹 Cartes de stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Employés inscrits */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
              <Users className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Employés inscrits</p>
              <h3 className="text-2xl font-bold">{data.totalEmployees}</h3>
            </div>
          </div>
          <div className="text-xs text-secondary-600 flex items-center">
            <TrendingUp className="h-3 w-3 mr-1" />
            <span>+12% ce mois-ci</span>
          </div>
        </div>

        {/* Employés actifs */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mr-4">
              <Activity className="h-6 w-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Employés actifs</p>
              <h3 className="text-2xl font-bold">{data.activeEmployees}</h3>
            </div>
          </div>
          <div className="text-xs text-secondary-600">
            {data.totalEmployees > 0
              ? `${((data.activeEmployees / data.totalEmployees) * 100).toFixed(0)}% du total`
              : "Aucune donnée"}
          </div>
        </div>

        {/* Activités réalisées */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mr-4">
              <Calendar className="h-6 w-6 text-accent-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Activités réalisées</p>
              <h3 className="text-2xl font-bold">{data.totalActivities}</h3>
            </div>
          </div>
          <div className="text-xs text-secondary-600 flex items-center">
            <TrendingUp className="h-3 w-3 mr-1" />
            <span>+24% vs mois dernier</span>
          </div>
        </div>

        {/* Satisfaction moyenne */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-highlight rounded-full flex items-center justify-center mr-4">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-neutral-500">Satisfaction moyenne</p>
              <h3 className="text-2xl font-bold">{data.avgSatisfaction}/5</h3>
            </div>
          </div>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${
                  star <= Math.floor(data.avgSatisfaction)
                    ? "text-accent-500"
                    : "text-neutral-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 🔹 Défis en cours */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Défis en cours</h2>
          <a
            href="/business/challenges"
            className="text-primary-600 hover:text-primary-700 text-sm flex items-center"
          >
            Voir tous les défis
            <ChevronRight className="h-4 w-4 ml-1" />
          </a>
        </div>

        {data.challengesInProgress > 0 ? (
          <p>{data.challengesInProgress} défis actifs actuellement.</p>
        ) : (
          <p className="text-neutral-500 text-sm">
            Aucun défi actif pour le moment.
          </p>
        )}
      </div>

      {/* 🔹 Employés les plus actifs */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Employés les plus actifs</h2>
        </div>

        {data.topEmployees.length > 0 ? (
          <div className="space-y-4">
            {data.topEmployees.map((emp: any, index: number) => (
              <div
                key={emp.email}
                className="flex items-center p-3 bg-neutral-50 rounded-lg"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-medium">
                  {index + 1}
                </div>
                <div className="ml-3 flex-grow">
                  <h4 className="font-medium text-sm">{emp.name}</h4>
                  <p className="text-xs text-neutral-500">{emp.email}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">{emp.activitiesCount}</p>
                  <p className="text-xs text-neutral-500">activités</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-neutral-500 text-sm">
            Pas encore d’activités enregistrées.
          </p>
        )}
      </div>
    </div>
  );
}
