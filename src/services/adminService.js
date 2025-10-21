import api from './api';

const USERS_API_URL = '/Users';
const AUDIT_API_URL = '/AuditLogs';

const getAppUsers = async () => {
    const response = await api.get(USERS_API_URL);
    return response.data;
};

const getAuditLogs = async () => {
    const response = await api.get(AUDIT_API_URL);
    return response.data;
};

// NEW: Function to link a user to an employee
const linkUserToEmployee = async (userId, employeeId) => {
    const response = await api.post(`${USERS_API_URL}/${userId}/link-employee`, { employeeId });
    return response.data;
};

const adminService = {
    getAppUsers,
    getAuditLogs,
    linkUserToEmployee, // <-- EXPORT NEW FUNCTION
};

export default adminService;