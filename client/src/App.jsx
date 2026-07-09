import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Browse from './pages/Browse';
import Dashboard from './pages/Dashboard';
import CreateOpportunity from './pages/CreateOpportunity';
import MyShifts from './pages/MyShifts';
import VerifyHours from './pages/VerifyHours';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin', 'organization']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-opportunity"
            element={
              <ProtectedRoute allowedRoles={['organization']}>
                <CreateOpportunity />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-shifts"
            element={
              <ProtectedRoute allowedRoles={['volunteer']}>
                <MyShifts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verify-hours"
            element={
              <ProtectedRoute allowedRoles={['organization']}>
                <VerifyHours />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
