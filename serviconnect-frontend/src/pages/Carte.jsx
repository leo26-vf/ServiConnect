import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import api from '../services/api';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function Carte() {
  const [prestataires, setPrestataires] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/services/')
      .then(res => {
        const uniqueOwners = [];
        const seen = new Set();
        res.data.forEach(s => {
          if (!seen.has(s.owner_username)) {
            seen.add(s.owner_username);
            uniqueOwners.push(s);
          }
        });
        setPrestataires(uniqueOwners);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const djiboutiCenter = [11.5721, 43.1456];

  const randomOffset = (index) => ({
    lat: 11.5721 + (Math.random() - 0.5) * 0.05,
    lng: 43.1456 + (Math.random() - 0.5) * 0.05,
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="text-center">
        <div className="text-5xl mb-4">🗺️</div>
        <p className="text-gray-600 text-lg">Chargement de la carte...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-blue-50">

      <nav className="bg-blue-600 px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <span className="text-2xl">🏠</span>
          <h2 className="text-xl font-bold text-white">ServiConnect</h2>
        </div>
        <button onClick={() => navigate('/services')}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-50 transition">
          📋 Voir les services
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-6">

        <div className="bg-white rounded-2xl shadow-md p-4 mb-4 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-1">🗺️ Prestataires à Djibouti</h3>
          <p className="text-gray-500">Cliquez sur un marqueur pour voir le prestataire</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-4" style={{ height: '450px' }}>
          <MapContainer
            center={djiboutiCenter}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap'
            />
            {prestataires.map((p, i) => {
              const pos = randomOffset(i);
              return (
                <Marker key={i} position={[pos.lat, pos.lng]}>
                  <Popup>
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg mx-auto mb-2">
                        {p.owner_username.charAt(0).toUpperCase()}
                      </div>
                      <p className="font-bold text-gray-800">{p.owner_username}</p>
                      <p className="text-sm text-blue-600">{p.title}</p>
                      <p className="text-sm font-bold text-green-600">{p.price} FDJ</p>
                      <button
                        onClick={() => navigate(`/prestataire/${p.owner_username}`)}
                        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
                        Voir le profil
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prestataires.map((p, i) => (
            <div key={i}
              onClick={() => navigate(`/prestataire/${p.owner_username}`)}
              className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:shadow-md transition">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shrink-0">
                {p.owner_username.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-gray-800">{p.owner_username}</p>
                <p className="text-sm text-gray-500">{p.title}</p>
                <p className="text-sm font-bold text-blue-600">{p.price} FDJ</p>
              </div>
              <span className="ml-auto text-blue-400">→</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Carte;
