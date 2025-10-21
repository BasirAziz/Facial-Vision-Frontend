import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { ThemeProvider } from './context/ThemeContext';

// Lazily load all page components for performance
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const PersonnelManagementPage = lazy(() => import('./pages/PersonnelManagementPage'));
const DeviceManagementPage = lazy(() => import('./pages/DeviceManagementPage'));
const AccessControlPage = lazy(() => import('./pages/AccessControlPage'));
const AttendanceLogsPage = lazy(() => import('./pages/AttendanceLogsPage'));
const SystemSettingsPage = lazy(() => import('./pages/SystemSettingsPage'));
const AdminPanelPage = lazy(() => import('./pages/AdminPanelPage'));
const ShiftsPage = lazy(() => import('./pages/ShiftsPage'));
const VisitorAccessPage = lazy(() => import('./pages/VisitorAccessPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const SalaryManagementPage = lazy(() => import('./pages/SalaryManagementPage'));
const ProfileSettingsPage = lazy(() => import('./pages/ProfileSettingsPage'));
const MyAttendancePage = lazy(() => import('./pages/MyAttendancePage'));
const MyShiftsPage = lazy(() => import('./pages/MyShiftsPage'));
const AuditLogsPage = lazy(() => import('./pages/AuditLogsPage'));


// FINAL FIX: Import the ThemeProvider

const App = () => {
  return (
    // FINAL FIX: Wrap the application's routes with the ThemeProvider
    <ThemeProvider>
      <Suspense fallback={<div className="vh-100 d-flex justify-content-center align-items-center">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="personnel" element={<PersonnelManagementPage />} />
            <Route path="devices" element={<DeviceManagementPage />} />
            <Route path="access-control" element={<AccessControlPage />} />
            <Route path="attendance" element={<AttendanceLogsPage />} />
            <Route path="shifts" element={<ShiftsPage />} />
            <Route path="visitors" element={<VisitorAccessPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SystemSettingsPage />} />
            <Route path="profile" element={<ProfileSettingsPage />} />
            <Route path="my-attendance" element={<MyAttendancePage />} />
            <Route path="my-shifts" element={<MyShiftsPage />} />
            <Route path="audit" element={<AuditLogsPage />} />
            
            <Route 
              path="admin" 
              element={
                <ProtectedRoute allowedRoles={['Admin', 'Super Admin']}>
                  <AdminPanelPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="salary" 
              element={
                <ProtectedRoute allowedRoles={['Super Admin']}>
                  <SalaryManagementPage />
                </ProtectedRoute>
              } 
            />
            
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
};

export default App;

