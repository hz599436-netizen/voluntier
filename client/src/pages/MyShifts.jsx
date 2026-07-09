import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function MyShifts() {
  const [shifts, setShifts] = useState([]);
  const [hoursInputs, setHoursInputs] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadShifts();
  }, []);

  function loadShifts() {
    api.get('/signups/mine').then((res) => setShifts(res.data));
  }

  function handleHoursChange(signupId, value) {
    setHoursInputs({ ...hoursInputs, [signupId]: value });
  }

  async function handleLogHours(signupId) {
    const hoursLogged = hoursInputs[signupId];
    if (!hoursLogged || hoursLogged <= 0) {
      setMessage('Enter a valid number of hours first.');
      return;
    }
    try {
      await api.post('/hours', { signupId, hoursLogged });
      setMessage('Hours logged! Waiting on organization verification.');
      setHoursInputs({ ...hoursInputs, [signupId]: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not log hours.');
    }
  }

  async function handleCancel(signupId) {
    try {
      await api.put(`/signups/${signupId}/cancel`);
      setMessage('Signup cancelled.');
      loadShifts();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not cancel.');
    }
  }

  return (
    <div>
      <div className="page-hero">
        <h1>My Shifts</h1>
        <p>Track your upcoming shifts and log hours after you volunteer.</p>
      </div>

      {message && <p className="error" style={{ color: 'var(--accent-bright)', borderColor: 'var(--accent)' }}>{message}</p>}

      <ul className="opportunity-list">
        {shifts.length === 0 && <p>You haven't signed up for anything yet — head to Browse!</p>}
        {shifts.map((shift) => (
          <li key={shift.sid} className="opportunity-card">
            <span className={`badge badge-${shift.category}`}>{shift.status}</span>
            <h3>{shift.title}</h3>
            <p><strong>When:</strong> {new Date(shift.start_time).toLocaleString()}</p>

            {shift.status === 'confirmed' && (
              <>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', alignItems: 'center' }}>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    placeholder="Hours"
                    value={hoursInputs[shift.sid] || ''}
                    onChange={(e) => handleHoursChange(shift.sid, e.target.value)}
                    style={{
                      width: '90px', padding: '0.5rem', background: 'var(--surface-light)',
                      border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)',
                    }}
                  />
                  <button onClick={() => handleLogHours(shift.sid)}>Log hours</button>
                </div>
                <button
                  onClick={() => handleCancel(shift.sid)}
                  style={{ marginTop: '0.6rem', background: 'transparent', color: 'var(--error)', border: '1px solid var(--error)', boxShadow: 'none' }}
                >
                  Cancel signup
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}