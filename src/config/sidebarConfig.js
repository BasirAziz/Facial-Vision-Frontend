import React from 'react';
import {
    LayoutDashboard, Users, HardDrive, Lock, Calendar, Settings, UserCog,
    FileText, QrCode, DollarSign, ShieldAlert, History
} from 'lucide-react';

// Define roles
const ROLES = {
    USER: 'user',
    ADMIN: 'admin',
    SUPERADMIN: 'superadmin'
};

// Sidebar Navigation Configuration
export const sidebarConfig = [
    // Common
    {
        label: 'Dashboard',
        path: '/dashboard',
        icon: <LayoutDashboard size={20} />,
        roles: [ROLES.USER, ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    // User Role
    {
        label: 'My Attendance',
        path: '/my-attendance',
        icon: <Calendar size={20} />,
        roles: [ROLES.USER]
    },
    {
        label: 'My Shifts',
        path: '/my-shifts',
        icon: <History size={20} />,
        roles: [ROLES.USER]
    },
    // Admin Role
    {
        label: 'Device Management',
        path: '/devices',
        icon: <HardDrive size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'Personnel Management',
        path: '/personnel',
        icon: <Users size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'Attendance Logs',
        path: '/attendance',
        icon: <Calendar size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'Shifts & Rules',
        path: '/shifts',
        icon: <History size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'Access Control',
        path: '/access-control',
        icon: <Lock size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'QR Visitor Access',
        path: '/visitors',
        icon: <QrCode size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    {
        label: 'Reports',
        path: '/reports',
        icon: <FileText size={20} />,
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
    },
    // Super Admin Role
    {
        label: 'Salary Management',
        path: '/salary',
        icon: <DollarSign size={20} />,
        roles: [ROLES.SUPERADMIN]
    },
    {
        label: 'Admin Panel',
        path: '/admin',
        icon: <UserCog size={20} />,
        roles: [ROLES.SUPERADMIN]
    },
    {
        label: 'System Settings',
        path: '/settings',
        icon: <Settings size={20} />,
        roles: [ROLES.SUPERADMIN]
    },
    {
        label: 'Audit Logs',
        path: '/audit',
        icon: <ShieldAlert size={20} />,
        roles: [ROLES.SUPERADMIN]
    },
    // Common
    {
        label: 'Profile Settings',
        path: '/profile',
        icon: <Settings size={20} />,
        roles: [ROLES.USER, ROLES.ADMIN, ROLES.SUPERADMIN]
    }
];