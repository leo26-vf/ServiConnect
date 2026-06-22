import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ username: '', email: '', phone: '', bio: '' });
  const [document, setDocument] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [docSuccess, setDocSuccess] = useState('');
  const [docError, setDocError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/auth/me/')
      .then(res => {
        setUser(res.data);
        setForm({
          username: res.data.username || '',
          email: res.data.email || '',
          phone: res.data.phone || '',
          bio: res.data.bio || '',
        });
        setLoading(false);
      })
      .catch(() => {
        localStorage.clear();
        navigate('/login');
      });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      await api.patch('/auth/me/update/', form);
      setSuccess('✅ Profil mis à jour avec succès !');
    } catch {
      setError('❌ Erreur lors de la mise à jour.');
    }
  };

  const handleDocumentUpload = async (e) => {
    e.preventDefault();
    setDocSuccess('');
    setDocError('');
    if (!document) {
      setDocError('❌ Veuillez choisir un fichier.');
      return;
    }
    const formData = new FormData();
    formData.append('document', document);
    try {
      await api.post('/auth/me/upload-document/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setDocSuccess('✅ Document soumis ! En attente de vérification par l\'administrateur.');
    } catch {
      setDocError('❌ Erreur lors de l\'envoi du document.');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <p className="text-gray-500">Chargement...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-blue-50">

      <nav className="bg-blue-600 px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <span className="text-2xl">🏠</span>
          <h2 className="text-xl font-bold text-white">ServiConnect</h2>
        </div>
        <button onClick={() => navigate('/dashboard')}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-50 transition">
          ← Dashboard
        </button>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header profil */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-5 text-center">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold mx-auto mb-3">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-gray-800">{user.username}</h2>
          <p className="text-gray-500">{user.email}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className={`px-4 py-1 rounded-full text-sm font-bold ${user.role === 'prestataire' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
              {user.role === 'prestataire' ? '🛠 Prestataire' : '👤 Client'}
            </span>
            {user.est_verifie && (
              <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold">
                ✅ Vérifié
              </span>
            )}
          </div>
        </div>

        {/* Statut vérification */}
        {user.role === 'prestataire' && (
          <div className={`rounded-2xl shadow-md p-5 mb-5 ${
            user.statut_verification === 'approuve' ? 'bg-green-50 border-2 border-green-200' :
            user.statut_verification === 'refuse' ? 'bg-red-50 border-2 border-red-200' :
            'bg-yellow-50 border-2 border-yellow-200'
          }`}>
            <h3 className="font-bold text-gray-800 text-lg mb-2">📋 Statut de vérification</h3>
            {user.statut_verification === 'approuve' && (
              <p className="text-green-700 font-medium">✅ Votre profil est vérifié ! Les clients peuvent vous faire confiance.</p>
            )}
            {user.statut_verification === 'refuse' && (
              <p className="text-red-700 font-medium">❌ Votre document a été refusé. Veuillez soumettre un nouveau document valide.</p>
            )}
            {user.statut_verification === 'en_attente' && !user.document && (
              <p className="text-yellow-700 font-medium">⚠️ Vous n'avez pas encore soumis de document de vérification.</p>
            )}
            {user.statut_verification === 'en_attente' && user.document && (
              <p className="text-yellow-700 font-medium">⏳ Votre document est en cours de vérification par l'administrateur.</p>
            )}
          </div>
        )}

        {/* Upload document */}
        {user.role === 'prestataire' && user.statut_verification !== 'approuve' && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-5">
            <h3 className="text-lg font-bold text-gray-800 mb-2">📄 Soumettre un document</h3>
            <p className="text-gray-500 text-sm mb-4">
              Soumettez votre certificat, diplôme ou carte professionnelle pour être vérifié et gagner la confiance des clients.
            </p>

            {docSuccess && <p className="text-green-600 bg-green-50 px-4 py-3 rounded-xl mb-4 font-medium">{docSuccess}</p>}
            {docError && <p className="text-red-600 bg-red-50 px-4 py-3 rounded-xl mb-4 font-medium">{docError}</p>}

            <form onSubmit={handleDocumentUpload}>
              <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 text-center mb-4 bg-blue-50">
                <p className="text-4xl mb-2">📎</p>
                <p className="text-gray-600 mb-3">Choisissez votre document</p>
                <p className="text-gray-400 text-sm mb-3">(PDF, JPG, PNG acceptés)</p>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={e => setDocument(e.target.files[0])}
                  className="w-full"
                />
                {document && (
                  <p className="text-green-600 mt-2 font-medium">📄 {document.name}</p>
                )}
              </div>
              <button type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition">
                📤 Envoyer le document
              </button>
            </form>
          </div>
        )}

        {/* Formulaire profil */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">✏️ Modifier mon profil</h3>

          {success && <p className="text-green-600 bg-green-50 px-4 py-3 rounded-xl mb-4 font-medium">{success}</p>}
          {error && <p className="text-red-600 bg-red-50 px-4 py-3 rounded-xl mb-4 font-medium">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Nom d'utilisateur</label>
              <input type="text" name="username" value={form.username} onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">📞 Téléphone</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange}
                placeholder="+253 77 00 00 00"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-lg" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">📝 Description</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={4}
                placeholder="Décrivez vos compétences et votre expérience..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none text-lg" />
            </div>
            <button type="submit"
              className="w-full py-3 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 transition">
              💾 Sauvegarder
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Profile;