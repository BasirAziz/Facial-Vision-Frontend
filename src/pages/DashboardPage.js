import React from 'react';
import useAuth from '../hooks/useAuth';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import UserDashboard from '../components/dashboard/UserDashboard';
import SuperAdminDashboard from '../components/dashboard/SuperAdminDashboard';

const DashboardPage = () => {
    const { role } = useAuth();

    // Render the correct dashboard based on the user's role
    switch (role) {
        case 'superadmin':
            return <SuperAdminDashboard />;
        case 'admin':
            return <AdminDashboard />;
        case 'user':
            return <UserDashboard />;
        default:
            // Fallback for unknown roles or while role is loading
            return <div>Loading dashboard...</div>;
    }
};

export default DashboardPage;