import api from './api';

// The endpoint '/Visitors' should match your backend controller for visitors.
// Please verify the correct endpoint from your Swagger UI.
const API_URL = '/Visitors';

const getVisitors = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

const addVisitor = async (visitor) => {
    // The data structure sent here must match the DTO in your backend.
    const response = await api.post(API_URL, visitor);
    return response.data;
};

const visitorService = {
    getVisitors,
    addVisitor,
};

export default visitorService;