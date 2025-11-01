import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, Clock, MapPin, Loader2, PlusCircle } from 'lucide-react';
import api from '@/services/API';

export default function UserPlanning() {
  const { user } = useAuth();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [newActivity, setNewActivity] = useState({
    name: '',
    type: '',
    date: '',
    time: '',
    duration: ''
  });

  // Charger les activités
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await api.getActivities();
        setActivities(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement :", err);
        setError('Impossible de charger les activités.');
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  // Ajouter une activité
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.createActivity(newActivity);
      setActivities((prev) => [...prev, res.data]);
      setFormVisible(false);
      setNewActivity({ name: '', type: '', date: '', time: '', duration: '' });
    } catch (err) {
      console.error("Erreur ajout activité :", err);
      setError("Échec de l'ajout de l'activité.");
    }
  };

  // Supprimer une activité
  const handleCancel = async (id: string) => {
    setError('');
    try {
      if (!id) throw new Error("ID d'activité manquant");
      await api.deleteActivity(id);
      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch (err: any) {
      console.error("Erreur suppression activité :", err);
      if (err.response?.status === 404)
        setError("Activité introuvable ou déjà supprimée.");
      else if (err.response?.status === 401)
        setError("Non autorisé à supprimer cette activité.");
      else setError("Échec de la suppression.");
    }
  };

  // Loader
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-12 w-12 text-primary-500" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Mon planning</h1>
        <button
          onClick={() => setFormVisible(!formVisible)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          <PlusCircle size={18} />
          Nouvelle activité
        </button>
      </div>

      {/* Formulaire d'ajout */}
      {formVisible && (
        <form onSubmit={handleAdd} className="bg-white shadow rounded-lg p-4 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nom de l'activité"
              value={newActivity.name}
              onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Type (ex: sport, bien-être...)"
              value={newActivity.type}
              onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="date"
              value={newActivity.date}
              onChange={(e) => setNewActivity({ ...newActivity, date: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="time"
              value={newActivity.time}
              onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Durée (ex: 1h)"
              value={newActivity.duration}
              onChange={(e) => setNewActivity({ ...newActivity, duration: e.target.value })}
              className="border p-2 rounded"
            />
          </div>
          <button type="submit" className="mt-2 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
            Ajouter
          </button>
        </form>
      )}

      {/* Message d'erreur */}
      {error && <div className="text-red-500 text-center">{error}</div>}

      {/* Liste des activités */}
      {activities.length === 0 ? (
        <p className="text-neutral-500 text-center">Aucune activité planifiée pour le moment.</p>
      ) : (
        <div className="space-y-3">
          {activities.map((a) => (
            <div key={a._id} className="flex justify-between items-center bg-white shadow rounded-lg p-4">
              <div>
                <h3 className="font-semibold text-lg">{a.name}</h3>
                <div className="flex items-center gap-2 text-sm text-neutral-600">
                  <Calendar size={16} /> {a.date}
                  <Clock size={16} /> {a.time}
                  {a.duration && (
                    <>
                      <MapPin size={16} /> {a.duration}
                    </>
                  )}
                </div>
              </div>
              <button
                onClick={() => handleCancel(a._id)}
                className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
