import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CreateOpportunity() {
  const [form, setForm] = useState({
    title: '', description: '', address: '', postalCode: '',
    category: 'community', requiredSkills: '', capacity: 1,
    startTime: '', endTime: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'capacity' ? Number(value) : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await api.post('/opportunities', form);
      setSuccess('Opportunity posted!');
      setTimeout(() => navigate('/browse'), 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create opportunity.');
    }
  }

  return (
    <div className="auth-page" style={{ maxWidth: 480 }}>
      <h1>Post an opportunity</h1>
      <form onSubmit={handleSubmit}>
        <label>Title<input name="title" value={form.title} onChange={handleChange} required /></label>
        <label>Description<textarea name="description" value={form.description} onChange={handleChange} required rows={4} /></label>
        <label>Address<input name="address" value={form.address} onChange={handleChange} /></label>
        <label>Postal code<input name="postalCode" value={form.postalCode} onChange={handleChange} /></label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="environmental">Environmental</option>
            <option value="education">Education</option>
            <option value="healthcare">Healthcare</option>
            <option value="community">Community</option>
          </select>
        </label>
        <label>Required skills<input name="requiredSkills" value={form.requiredSkills} onChange={handleChange} /></label>
        <label>Capacity<input type="number" name="capacity" min="1" value={form.capacity} onChange={handleChange} required /></label>
        <label>Start time<input type="datetime-local" name="startTime" value={form.startTime} onChange={handleChange} required /></label>
        <label>End time<input type="datetime-local" name="endTime" value={form.endTime} onChange={handleChange} required /></label>
        {error && <p className="error">{error}</p>}
        {success && <p style={{ color: 'var(--accent-bright)' }}>{success}</p>}
        <button type="submit">Post opportunity</button>
      </form>
    </div>
  );
}