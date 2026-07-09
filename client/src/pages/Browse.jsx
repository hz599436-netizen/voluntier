import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Browse() {
  const [opportunities, setOpportunities] = useState([]);
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const params = category ? { category } : {};
    api.get('/opportunities', { params }).then((res) => setOpportunities(res.data));
  }, [category]);

  async function handleSignUp(opportunityId) {
    try {
      const res = await api.post('/signups', { opportunityId });
      setMessage(
        res.data.status === 'waitlisted'
          ? "You're on the waitlist -- we'll confirm you if a spot opens up."
          : "You're signed up!"
      );
    } catch (err) {
      setMessage(err.response?.data?.message || 'Sign up failed.');
    }
  }

  return (
    <div>
      <div className="page-hero">
        <h1>Find your next opportunity</h1>
        <p>"Your time has power and every hour counts. Make a difference!"</p>
      </div>

      <div className="filter-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          <option value="environmental">Environmental</option>
          <option value="education">Education</option>
          <option value="healthcare">Healthcare</option>
          <option value="community">Community</option>
        </select>
      </div>

      {message && <p className="error" style={{ color: 'var(--accent-bright)', borderColor: 'var(--accent)' }}>{message}</p>}

      <ul className="opportunity-list">
        {opportunities.map((opp) => (
          <li key={opp.oid} className="opportunity-card">
            {opp.category && <span className={`badge badge-${opp.category}`}>{opp.category}</span>}
            <h3>{opp.title}</h3>
            <p>{opp.description}</p>
            <p><strong>Org:</strong> {opp.org_name}</p>
            <p><strong>When:</strong> {new Date(opp.start_time).toLocaleString()}</p>
            <p><strong>Spots:</strong> {opp.confirmed_count}/{opp.capacity}</p>
            {user?.role === 'volunteer' && (
              <button onClick={() => handleSignUp(opp.oid)}>Sign up</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}