import api from './api';

const API_URL = '/AttendanceLogs';

const getAttendanceLogs = async (filters) => {
    const params = {};
    if (filters?.date) {
        params.startDate = filters.date;
        params.endDate = filters.date;
    }
    const response = await api.get(API_URL, { params });
    return response.data;
};

// NEW: Function to add a manual attendance log
const addManualLog = async (logData) => {
    // The endpoint '/manual' must match your backend controller's route
    const response = await api.post(`${API_URL}/manual`, logData);
    return response.data;
};


const attendanceService = {
    getAttendanceLogs,
    addManualLog, // <-- EXPORT NEW FUNCTION
};

export default attendanceService;
