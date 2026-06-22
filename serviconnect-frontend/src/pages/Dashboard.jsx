import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';
import LanguageSwitcher from '../components/LanguageSwitcher';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/auth/me/')
      .then(res => setUser(res.data))
      .catch(() => { localStorage.clear(); navigate('/login'); });
  }, []);

  const handleLogout = () => { localStorage.clear(); navigate('/login'); };

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f172a' }}>
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400">{t('loading')}</p>
      </div>
    </div>
  );

  const menuItems = [
    { icon: '🔍', label: t('services'), sub: 'Trouver un prestataire', path: '/services', color: 'from-blue-500 to-blue-700' },
    { icon: '💬', label: t('messages'), sub: t('my_conversations'), path: '/messages', color: 'from-green-500 to-green-700' },
    { icon: '➕', label: t('propose_service'), sub: 'Ajouter mon service', path: '/services/create', color: 'from-purple-500 to-purple-700' },
    { icon: '👤', label: t('profile'), sub: 'Modifier mes infos', path: '/profile', color: 'from-orange-500 to-orange-700' },
    { icon: '🗺️', label: t('map'), sub: 'Prestataires près de vous', path: '/carte', color: 'from-teal-500 to-teal-700', full: true },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#0f172a' }}>

      {/* Navbar */}
      <nav style={{ background: 'rgba(15,23,42,0.95)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">S</div>
          <span className="text-white font-bold text-xl">ServiConnect</span>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition border border-red-500/20">
            🚪 {t('logout')}
          </button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 pt-28 pb-8">

        {/* Profile Card */}
        <div className="relative rounded-3xl overflow-hidden mb-6"
          style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #0ea5e9 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          <div className="relative p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 border border-white/30">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{t('hello')}, {user.username} ! 👋</h2>
            <p className="text-blue-200 text-sm mb-3">{user.email}</p>
            <div className="flex items-center justify-center gap-2">
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold backdrop-blur-sm border ${user.role === 'prestataire' ? 'bg-purple-500/20 text-purple-200 border-purple-400/30' : 'bg-blue-500/20 text-blue-200 border-blue-400/30'}`}>
                {user.role === 'prestataire' ? `🛠 ${t('provider_role')}` : `👤 ${t('client')}`}
              </span>
              {user.est_verifie && (
                <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-green-500/20 text-green-200 border border-green-400/30 backdrop-blur-sm">
                  ✅ {t('verified')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 gap-3">
          {menuItems.map((item, i) => (
            <button key={i}
              onClick={() => navigate(item.path)}
              className={`${item.full ? 'col-span-2' : ''} relative rounded-2xl p-5 text-left overflow-hidden group transition-all hover:scale-105 hover:shadow-2xl`}
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl mb-3 shadow-lg`}>
                {item.icon}
              </div>
              <p className="font-bold text-white text-base">{item.label}</p>
              <p className="text-gray-400 text-sm mt-0.5">{item.sub}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;