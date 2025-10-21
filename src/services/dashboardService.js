import api from './api';

const API_URL = '/dashboard';

// Fetch the main stats for the top cards
export const getDashboardStats = async () => {
    const response = await api.get(`${API_URL}/stats`);
    return response.data;
};

// Fetch data for the attendance line chart
export const getAttendanceTrend = async () => {
    const response = await api.get(`${API_URL}/attendance-trend`);
    return response.data;
};

// Fetch data for the device health pie chart
export const getDeviceHealth = async () => {
    const response = await api.get(`${API_URL}/device-health`);
    return response.data;
};

// FINAL FIX: Add the missing function to get data for the admin overview section
export const getAdminOverview = async () => {
    const response = await api.get(`${API_URL}/admin-overview`);
    return response.data;
};


// --- MOCK/PLACEHOLDER FUNCTIONS ---

export const getRealtimeLogs = async () => {
    await new Promise(res => setTimeout(res, 100));
    return [
        { id: 1, message: 'Live connection established.', timestamp: new Date().toLocaleTimeString() },
    ];
};

export const getAlerts = async () => {
    await new Promise(res => setTimeout(res, 100));
    return [
        { id: 1, severity: 'info', message: 'System is running normally.' },
    ];
};

