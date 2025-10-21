import api from './api';

const API_URL = '/Devices';

const getDevices = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// MODIFICATION: Add the new function to create a device
const addDevice = async (deviceData) => {
    const response = await api.post(API_URL, deviceData);
    return response.data;
};

const updateDevice = async (id, deviceData) => {
    const response = await api.put(`${API_URL}/${id}`, deviceData);
    return response.data;
};

const unlockDoor = async (deviceIdCode) => {
    const response = await api.post('/BiometricDevice/unlock-door', { deviceIdCode });
    return response.data;
};

const deviceService = {
    getDevices,
    addDevice,
    updateDevice,
    unlockDoor,
};

export default deviceService;

