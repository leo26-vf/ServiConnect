import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';

function Messages() {
  const [conversations, setConversations] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/auth/me/').then(res => setCurrentUser(res.data));
    api.get('/conversations/').then(res => { setConversations(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f172a' }}>
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#0f172a' }}>

      <nav style={{ background: 'rgba(15,23,42,0.95)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">S</div>
          <span className="text-white font-bold text-xl">ServiConnect</span>
        </div>
        <button onClick={() => navigate('/dashboard')}
          className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5 transition border border-white/10">
          ← {t('dashboard')}
        </button>
      </nav>

      <div className="max-w-2xl mx-auto px-4 pt-28 pb-8">
        <h3 className="text-white font-bold text-xl mb-5">💬 {t('my_conversations')}</h3>

        {conversations.length === 0 ? (
          <div className="text-center py-16 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-5xl mb-4">💬</p>
            <p className="text-gray-400 text-lg mb-4">Aucune conversation pour le moment.</p>
            <button onClick={() => navigate('/services')}
              className="px-6 py-3 rounded-xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)' }}>
              🔍 {t('services')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {conversations.map(conv => {
              const otherUser = conv.participants_usernames.find(u => u !== currentUser?.username);
              return (
                <div key={conv.id} onClick={() => navigate(`/messages/${conv.id}`)}
                  className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition hover:scale-[1.01]"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {otherUser?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-semibold text-white">{otherUser}</p>
                      {conv.unread_count > 0 && (
                        <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                          {conv.unread_count}
                        </span>
                      )}
                    </div>
                    {conv.service_title && (
                      <p className="text-xs text-blue-400 mb-1">📌 {conv.service_title}</p>
                    )}
                    {conv.last_message && (
                      <p className="text-sm text-gray-500 truncate">{conv.last_message.content}</p>
                    )}
                  </div>
                  <span className="text-gray-600">→</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;