import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function PrestataireProfile() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/prestataire/${username}/`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Prestataire introuvable.');
        setLoading(false);
      });
  }, [username]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-500">Chargement...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <button onClick={() => navigate('/services')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Retour aux services
        </button>
      </div>
    </div>
  );

  const { user, services } = data;

  return (
    <div className="min-h-screen bg-gray-50">

      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => navigate('/')}>
          ServiConnect
        </h2>
        <button onClick={() => navigate('/services')}
          className="text-gray-600 hover:text-blue-600 font-medium transition">
          ← Retour aux services
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Header prestataire */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-4xl font-bold shrink-0">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-800">{user.username}</h2>
                <span className="bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
                  🛠 Prestataire
                </span>
              </div>
              <p className="text-gray-500 mb-2">{user.email}</p>
              {user.phone && (
                <p className="text-gray-500 text-sm">📞 {user.phone}</p>
              )}
              {user.bio && (
                <p className="text-gray-700 mt-3 leading-relaxed">{user.bio}</p>
              )}
            </div>
            <div className="text-right shrink-0">
              <div className="bg-blue-50 rounded-xl px-5 py-3">
                <p className="text-2xl font-bold text-blue-600">{services.length}</p>
                <p className="text-xs text-gray-500">service{services.length > 1 ? 's' : ''} actif{services.length > 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services du prestataire */}
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Services proposés par {user.username}
        </h3>

        {services.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center shadow-sm border border-gray-100">
            <p className="text-gray-400">Ce prestataire n'a pas encore de services actifs.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map(service => (
              <div key={service.id} className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{service.title}</h4>
                  <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                    actif
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-bold text-lg">{service.price} FDJ</span>
                  {service.category_name && (
                    <span className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full">
                      {service.category_name}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default PrestataireProfile;