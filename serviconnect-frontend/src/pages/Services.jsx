import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';
import LanguageSwitcher from '../components/LanguageSwitcher';

function Services() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/auth/me/').then(res => setCurrentUser(res.data));
    api.get('/categories/').then(res => setCategories(res.data));
    api.get('/services/').then(res => { setServices(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce service ?')) return;
    try {
      await api.delete(`/services/${id}/`);
      setServices(services.filter(s => s.id !== id));
    } catch { alert('Erreur.'); }
  };

  const handleContact = async (service) => {
    try {
      const res = await api.post('/conversations/start/', {
        receiver_username: service.owner_username,
        service_id: service.id,
      });
      navigate(`/messages/${res.data.id}`);
    } catch { alert('Erreur.'); }
  };

  const filtered = services.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === '' || s.category === parseInt(selectedCategory);
    return matchSearch && matchCategory;
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f172a' }}>
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400">{t('loading')}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#0f172a' }}>

      {/* Navbar */}
      <nav style={{ background: 'rgba(15,23,42,0.95)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">S</div>
          <span className="text-white font-bold text-xl">ServiConnect</span>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button onClick={() => navigate('/messages')}
            className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5 transition border border-white/10">
            💬 {t('messages')}
          </button>
          <button onClick={() => navigate('/profile')}
            className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5 transition border border-white/10">
            👤 {t('profile')}
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 pt-28 pb-8">

        {/* Search */}
        <div className="rounded-2xl p-5 mb-6" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-white font-semibold mb-3 text-center">🔍 {t('search')}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="text" placeholder={t('search_placeholder')} value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
            <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
              className="px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)' }}>
              <option value="">{t('all_categories')}</option>
              {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
          </div>
        </div>

        {/* Add service button */}
        <button onClick={() => navigate('/services/create')}
          className="w-full mb-6 py-4 rounded-2xl font-bold text-white text-lg transition hover:opacity-90 flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
          ➕ {t('propose_service')}
        </button>

        <p className="text-gray-400 text-center mb-5">
          📋 {filtered.length} service{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-5xl mb-4">😔</p>
            <p className="text-gray-300 text-lg mb-2">{t('no_service')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map(service => (
              <div key={service.id} className="rounded-2xl overflow-hidden transition hover:scale-[1.02] hover:shadow-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

                {/* Header */}
                <div className="px-5 py-4 flex justify-between items-center"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>
                  <span className="text-white font-bold text-base">{service.title}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${service.status === 'actif' ? 'bg-green-400/20 text-green-300 border border-green-400/30' : 'bg-red-400/20 text-red-300 border border-red-400/30'}`}>
                    {service.status === 'actif' ? `✅ ${t('available')}` : `❌ ${t('unavailable')}`}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.description}</p>

                  {/* Price */}
                  <div className="rounded-xl p-3 mb-4 text-center" style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}>
                    <p className="text-gray-400 text-xs mb-1">{t('price')}</p>
                    <p className="text-blue-400 font-bold text-2xl">{service.price} <span className="text-base">FDJ</span></p>
                  </div>

                  {/* Provider */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
                      {service.owner_username.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-500 text-xs">{t('provider')}</p>
                      <div className="flex items-center gap-2">
                        <button onClick={() => navigate(`/prestataire/${service.owner_username}`)}
                          className="text-blue-400 font-semibold hover:underline text-sm">
                          {service.owner_username}
                        </button>
                        {service.owner_est_verifie && (
                          <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full border border-green-500/30">
                            ✅ {t('verified')}
                          </span>
                        )}
                      </div>
                    </div>
                    {service.category_name && (
                      <span className="text-xs px-3 py-1 rounded-full text-blue-300"
                        style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}>
                        {service.category_name}
                      </span>
                    )}
                  </div>

                  {/* Buttons */}
                  {currentUser && currentUser.username !== service.owner_username && (
                    <button onClick={() => handleContact(service)}
                      className="w-full py-3 rounded-xl font-bold text-white transition hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                      📞 {t('contact')}
                    </button>
                  )}

                  {currentUser && currentUser.username === service.owner_username && (
                    <div className="flex gap-2">
                      <button onClick={() => navigate(`/services/edit/${service.id}`)}
                        className="flex-1 py-3 rounded-xl font-bold text-blue-400 transition hover:bg-blue-500/10"
                        style={{ border: '1px solid rgba(37,99,235,0.3)' }}>
                        ✏️ Modifier
                      </button>
                      <button onClick={() => handleDelete(service.id)}
                        className="flex-1 py-3 rounded-xl font-bold text-red-400 transition hover:bg-red-500/10"
                        style={{ border: '1px solid rgba(239,68,68,0.3)' }}>
                        🗑️ Supprimer
                      </button>
                    </div>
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

export default Services;