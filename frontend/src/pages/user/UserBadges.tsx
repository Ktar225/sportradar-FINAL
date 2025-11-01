import { useEffect, useState } from 'react';
import api from '@/services/API';
import { Award } from 'lucide-react';

interface Badge {
  _id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
}

export default function UserBadges() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBadges = async () => {
      try {
       const res = await api.getBadges();
       setBadges(res.data);
      } catch (err) {
        setError("Impossible de charger les badges.");
      } finally {
        setLoading(false);
      }
    };

    fetchBadges();
  }, []);

  if (loading) return <div className="text-center p-6">Chargement...</div>;
  if (error) return <div className="text-red-500 text-center p-6">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Mes badges</h1>

      {badges.length === 0 ? (
        <p className="text-neutral-500 text-center">Aucun badge disponible pour le moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div key={badge._id} className="bg-white p-4 rounded-lg shadow border flex items-center gap-3">
              <div className="text-3xl">{badge.icon || '🏅'}</div>
              <div>
                <h3 className="font-semibold text-lg">{badge.name}</h3>
                <p className="text-sm text-neutral-600">{badge.description}</p>
                <p className="text-sm text-blue-500 font-semibold mt-1">+{badge.points} pts</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
