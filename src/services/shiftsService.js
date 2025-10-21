import api from './api';

const API_URL = '/Shifts';

const getShifts = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

const addShift = async (shiftData) => {
    const response = await api.post(API_URL, shiftData);
    return response.data;
};

const shiftsService = {
    getShifts,
    addShift,
};

export default shiftsService;
