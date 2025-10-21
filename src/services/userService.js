import api from './api';

// The endpoint '/User' will be a new controller for user-specific data.
const API_URL = '/User';

const getMyAttendance = async () => {
    // This endpoint should return attendance logs only for the logged-in user.
    const response = await api.get(`${API_URL}/my-attendance`);
    return response.data;
};

const getMyShifts = async () => {
    // This endpoint should return the shift schedule for the logged-in user.
    const response = await api.get(`${API_URL}/my-shifts`);
    return response.data;
};

const userService = {
    getMyAttendance,
    getMyShifts,
};

export default userService;