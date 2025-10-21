import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from '../features/auth/LoginPage';
import Dashboard from '../features/dashboard/Dashboard';
import UsersPage from '../features/users/UsersPage';
import PersonnelPage from '../features/personnel/PersonnelPage';
import AccessLogsPage from '../features/access-logs/AccessLogsPage';
import ProtectedRoute from './ProtectedRoute';
import Layout from '../components/Layout';

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<ProtectedRoute element={<Dashboard />} allowedRoles={['user', 'admin', 'superadmin']} />} />
        <Route path="users" element={<ProtectedRoute element={<UsersPage />} allowedRoles={['admin', 'superadmin']} />} />
        <Route path="access-logs" element={<ProtectedRoute element={<AccessLogsPage />} allowedRoles={['admin', 'superadmin']} />} />
        <Route path="personnel" element={<ProtectedRoute element={<PersonnelPage />} allowedRoles={['admin', 'superadmin']} />} />
        {/* Add other routes here */}
      </Route>
    </Routes>
  </Router>
);

export default AppRoutes;