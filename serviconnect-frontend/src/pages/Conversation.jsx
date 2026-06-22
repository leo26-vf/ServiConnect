import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';

function Conversation() {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    api.get('/auth/me/').then(res => setCurrentUser(res.data));
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = () => {
    api.get(`/conversations/${id}/messages/`)
      .then(res => { setMessages(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await api.post(`/conversations/${id}/messages/`, { content });
      setContent('');
      loadMessages();
    } catch { alert('Erreur.'); }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f172a' }}>
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0f172a' }}>

      <nav style={{ background: 'rgba(15,23,42,0.95)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">S</div>
          <span className="text-white font-bold text-xl">ServiConnect</span>
        </div>
        <button onClick={() => navigate('/messages')}
          className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5 transition border border-white/10">
          ← {t('messages')}
        </button>
      </nav>

      <div className="flex-1 max-w-2xl w-full mx-auto px-4 pt-28 pb-4 flex flex-col">

        <div className="flex-1 rounded-2xl p-4 mb-4 overflow-y-auto min-h-96 max-h-[60vh]"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <p className="text-gray-500">Commencez la conversation !</p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map(msg => {
                const isMe = currentUser && msg.sender_username === currentUser.username;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${isMe ? 'rounded-br-sm text-white' : 'rounded-bl-sm text-white'}`}
                      style={{ background: isMe ? 'linear-gradient(135deg, #2563eb, #1d4ed8)' : 'rgba(255,255,255,0.08)', border: isMe ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
                      {!isMe && <p className="text-xs font-semibold text-blue-400 mb-1">{msg.sender_username}</p>}
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${isMe ? 'text-blue-300' : 'text-gray-500'}`}>
                        {new Date(msg.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="flex gap-3">
          <input type="text" value={content} onChange={e => setContent(e.target.value)}
            placeholder={t('write_message')}
            className="flex-1 px-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
          <button type="submit"
            className="px-6 py-3 rounded-xl font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)' }}>
            {t('send')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Conversation;