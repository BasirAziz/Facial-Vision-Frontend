import api from './api';

const API_URL = '/Employees';

// MODIFICATION: Update getPersonnel to accept a search term
const getPersonnel = async (searchTerm = '') => {
    const response = await api.get(`${API_URL}?search=${searchTerm}`);
    return response.data;
};

const addPersonnel = async (personnelData) => {
    const response = await api.post(API_URL, personnelData);
    return response.data;
};

const editPersonnel = async (id, personnelData) => {
    const response = await api.put(`${API_URL}/${id}`, personnelData);
    return response.data;
};

const deletePersonnel = async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
};

const getEmployeeDeviceAccess = async (employeeId) => {
    const response = await api.get(`${API_URL}/${employeeId}/device-access`);
    return response.data;
};

const updateEmployeeDeviceAccess = async (employeeId, deviceIds) => {
    const response = await api.post(`${API_URL}/${employeeId}/device-access`, deviceIds);
    return response.data;
};

const personnelService = {
    getPersonnel,
    addPersonnel,
    editPersonnel,
    deletePersonnel,
    getEmployeeDeviceAccess,
    updateEmployeeDeviceAccess,
};

export default personnelService;

