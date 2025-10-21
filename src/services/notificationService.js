import api from './api';

const API_URL = '/notifications';

const getNotifications = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

const markAllAsRead = async () => {
    const response = await api.post(`${API_URL}/mark-as-read`);
    return response.data;
};

const notificationService = {
    getNotifications,
    markAllAsRead,
};

export default notificationService;
