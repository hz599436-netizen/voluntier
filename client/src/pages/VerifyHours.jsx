import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function VerifyHours() {
  const [pending, setPending] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadPending();
  }, []);

  function loadPending() {
    api.get('/hours/pending').then((res) => setPending(res.data));
  }

  async function handleVerify(hoursId) {
    try {
      await api.put(`/hours/${hoursId}/verify`);
      setMessage('Hours verified!');
      loadPending();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not verify hours.');
    }
  }

  return (
    <div>
      <div className="page-hero">
        <h1>Review Hours</h1>
        <p>Review and approve hours logged by volunteers.</p>
      </div>

      {message && <p className="error" style={{ color: 'var(--accent-bright)', borderColor: 'var(--accent)' }}>{message}</p>}

      <ul className="opportunity-list">
        {pending.length === 0 && <p>No hours pending verification.</p>}
        {pending.map((entry) => (
          <li key={entry.hid} className="opportunity-card">
            <h3>{entry.title}</h3>
            <p><strong>Volunteer:</strong> {entry.first_name} {entry.last_name}</p>
            <p><strong>Hours logged:</strong> {entry.hours_logged}</p>
            <p><strong>Logged at:</strong> {new Date(entry.logged_at).toLocaleString()}</p>
            <button onClick={() => handleVerify(entry.hid)}>approve</button>
          </li>
        ))}
      </ul>
    </div>
  );
}