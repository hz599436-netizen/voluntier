import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    api.get('/dashboard')
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load dashboard.'));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h1>Impact Dashboard</h1>
      <p>Welcome, {user?.first_name}.</p>

      <div className="stat-cards">
        <div className="stat-card"><h2>{stats.totalVerifiedHours}</h2><p>Total verified hours</p></div>
        <div className="stat-card"><h2>{stats.totalOpportunities}</h2><p>Total opportunities posted</p></div>
      </div>

      <h2>Hours by category</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={stats.hoursByCategory}>
          <XAxis dataKey="category" stroke="#d8c3a5" />
          <YAxis stroke="#d8c3a5" />
          <Tooltip contentStyle={{ background: '#3b2a1e', border: '1px solid #6b4f3a' }} />
          <Bar dataKey="hours" fill="#c08552" />
        </BarChart>
      </ResponsiveContainer>

      <h2>Monthly trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={stats.monthlyTrend}>
          <XAxis dataKey="month" stroke="#d8c3a5" />
          <YAxis stroke="#d8c3a5" />
          <Tooltip contentStyle={{ background: '#3b2a1e', border: '1px solid #6b4f3a' }} />
          <Line type="monotone" dataKey="hours" stroke="#c08552" />
        </LineChart>
      </ResponsiveContainer>

      <h2>Top volunteers</h2>
      <ol>
        {stats.topVolunteers.map((v) => (
          <li key={v.uid}>{v.first_name} {v.last_name} — {v.hours} hrs</li>
        ))}
      </ol>
    </div>
  );
}