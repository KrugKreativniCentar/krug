import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminBirthdays from './pages/AdminBirthdays';
import BirthdayCelebration from './pages/BirthdayCelebration';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function AdminRedirect() {
  const { session } = useAuth();
  return session ? <Navigate to="/admin/dashboard" replace /> : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rodjendani" element={<BirthdayCelebration />} />
        <Route path="/admin" element={<AdminRedirect />} />
        <Route path="/admin/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/birthdays" element={<AdminBirthdays />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
