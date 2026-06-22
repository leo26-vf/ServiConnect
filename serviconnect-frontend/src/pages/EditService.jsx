import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function EditService() {
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', status: 'actif' });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories/').then(res => setCategories(res.data));
    api.get(`/services/${id}/`).then(res => {
      const s = res.data;
      setForm({
        title: s.title,
        description: s.description,
        price: s.price,
        category: s.category,
        status: s.status,
      });
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/services/${id}/`, form);
      navigate('/services');
    } catch {
      setError('Erreur lors de la modification.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '500px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Modifier le service</h2>

        {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Titre</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} required
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows={3}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', resize: 'vertical' }} />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Prix (FDJ)</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} required
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Catégorie</label>
            <select name="category" value={form.category} onChange={handleChange} required
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}>
              <option value="">-- Choisir une catégorie --</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Statut</label>
            <select name="status" value={form.status} onChange={handleChange}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}>
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
            </select>
          </div>

          <button type="submit"
            style={{ width: '100%', padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '15px' }}>
            Sauvegarder
          </button>
          <button type="button" onClick={() => navigate('/services')}
            style={{ width: '100%', padding: '12px', background: 'transparent', color: '#666', border: '1px solid #ddd', borderRadius: '8px', fontWeight: '500', cursor: 'pointer', fontSize: '15px', marginTop: '0.5rem' }}>
            Annuler
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditService;