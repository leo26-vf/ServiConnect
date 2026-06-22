import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import bgImage from '../assets/image4.jpg';

function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'client' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register/', form);
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      navigate('/dashboard');
    } catch {
      setError("Erreur lors de l'inscription. Vérifiez vos informations.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-center text-white mb-2">ServiConnect</h1>
        <p className="text-center text-white/70 mb-6">Créer un nouveau compte</p>

        {error && <p className="text-red-300 text-sm text-center mb-4 bg-red-500/20 py-2 rounded-lg">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Nom d'utilisateur</label>
            <input type="text" name="username" value={form.username} onChange={handleChange} required
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Mot de passe</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Je suis un</label>
            <select name="role" value={form.role} onChange={handleChange}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="client" className="text-gray-800">Client</option>
              <option value="prestataire" className="text-gray-800">Prestataire</option>
            </select>
          </div>
          <button type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
            S'inscrire
          </button>
        </form>

        <p className="text-center text-sm text-white/60 mt-4">
          Déjà un compte ? <Link to="/login" className="text-blue-300 hover:underline">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;