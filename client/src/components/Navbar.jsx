import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Voluntier</Link>
      <div className="nav-links">
        <Link to="/browse">Browse</Link>
        {user && (user.role === 'admin' || user.role === 'organization') && (
          <Link to="/dashboard">Dashboard</Link>
        )}
        {user && user.role === 'organization' && (
          <Link to="/create-opportunity">Post Opportunity</Link>
        )}
        {user && user.role === 'organization' && (
  <Link to="/verify-hours">Review Hours</Link>
)}
        {user && user.role === 'volunteer' && (
          <Link to="/my-shifts">My Shifts</Link>
        )}
        {user ? (
          <>
            <span>Hi, {user.first_name}</span>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}