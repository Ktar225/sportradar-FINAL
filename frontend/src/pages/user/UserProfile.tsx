import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Pen, LogOut, CheckCircle2, Clock, Activity, Flame } from 'lucide-react';

const UserProfile: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return <div className="p-4 text-center">Utilisateur non connecté.</div>;
  }

  // Valeurs par défaut
  const goals = user.goals || ['Faire du sport 3x/semaine', 'Dormir mieux', 'Manger équilibré'];
  const stats = user.stats || {
    completedActivities: 0,
    totalHours: 0,
    avgIntensity: 0,
    activeStreak: 0,
  };

  const fullName = `${user.firstName || ''} ${user.lastName || ''}`;

  const handleEditProfile = () => navigate('/profile/edit');
  const handleLogout = () => logout();

  return (
    <div className="p-4 md:p-8 text-[#424242]">
      {/* 👤 Avatar + nom */}
      <div className="bg-[#F5F5F5] p-4 rounded-lg shadow flex items-center">
        <div className="w-20 h-20 bg-white flex items-center justify-center rounded-full mr-4">
          <User className="w-10 h-10 text-[#424242]" />
        </div>
        <h2 className="text-3xl font-bold">
          Bonjour {fullName} 👋
        </h2>
      </div>

      {/* 🎯 Objectifs */}
      <div className="bg-[#F5F5F5] p-4 rounded-lg shadow mt-4">
        <h3 className="text-xl font-bold mb-2">Mes objectifs</h3>
        <div className="flex flex-wrap gap-2">
          {goals.map((goal, i) => (
            <span
              key={i}
              className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm"
            >
              {goal}
            </span>
          ))}
        </div>
      </div>

      {/* 📊 Statistiques */}
      <div className="bg-[#F5F5F5] p-4 rounded-lg shadow mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center">
          <CheckCircle2 className="text-green-500 w-6 h-6 mr-2" /> {stats.completedActivities} activités terminées
        </div>
        <div className="flex items-center">
          <Clock className="text-blue-500 w-6 h-6 mr-2" /> {stats.totalHours} h au total
        </div>
        <div className="flex items-center">
          <Activity className="text-orange-500 w-6 h-6 mr-2" /> Intensité moyenne : {stats.avgIntensity}%
        </div>
        <div className="flex items-center">
          <Flame className="text-red-500 w-6 h-6 mr-2" /> {stats.activeStreak} jours consécutifs
        </div>
      </div>

      {/* 🔘 Boutons */}
      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={handleEditProfile}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          <Pen className="inline w-4 h-4 mr-2" /> Modifier
        </button>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        >
          <LogOut className="inline w-4 h-4 mr-2" /> Déconnexion
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
