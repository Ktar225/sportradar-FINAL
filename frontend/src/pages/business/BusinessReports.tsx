import { useEffect, useState } from "react";
import axios from "axios";
import { Download, BarChart2, FileText } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function BusinessReports() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  });

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token)
          api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        const res = await api.get("/businessDashboard"); // réutilise les données globales du dashboard
        setStats(res.data);
      } catch (err) {
        console.error("Erreur récupération des rapports :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Rapports et Analyses</h1>
        <button className="flex items-center bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700">
          <Download className="h-4 w-4 mr-2" />
          Exporter le rapport
        </button>
      </div>

      {/* Graphique de progression */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <BarChart2 className="w-5 h-5 mr-2 text-primary-600" />
          Activités hebdomadaires
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.progressChart}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="activities"
              stroke="#00BCD4"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tableau récapitulatif */}
      <div className="bg-white rounded-xl shadow-card p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-secondary-600" />
          Synthèse de l’entreprise
        </h2>
        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b">
              <td className="py-2 font-medium">Employés inscrits</td>
              <td>{stats.totalEmployees}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 font-medium">Employés actifs</td>
              <td>{stats.activeEmployees}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 font-medium">Activités totales</td>
              <td>{stats.totalActivities}</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 font-medium">Défis en cours</td>
              <td>{stats.challengesInProgress}</td>
            </tr>
            <tr>
              <td className="py-2 font-medium">Satisfaction moyenne</td>
              <td>{stats.avgSatisfaction}/5</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
