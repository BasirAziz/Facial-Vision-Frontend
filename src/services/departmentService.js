import api from './api';

const API_URL = '/Departments';

const getDepartments = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

const departmentService = {
    getDepartments,
};

export default departmentService;