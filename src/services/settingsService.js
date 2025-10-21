import api from './api';

const API_URL = '/System';

const getSettings = async () => {
    // FIX: This now correctly calls the GET endpoint we added to the controller.
    const response = await api.get(`${API_URL}/settings`);
    return response.data;
};

const updateSettings = async (newSettings) => {
    // This endpoint still doesn't exist, but we leave the function here for future implementation.
    console.warn("API endpoint for updating settings does not exist in the current backend controller.");
    // const response = await api.post(`${API_URL}/settings`, newSettings);
    // return response.data;
    alert("Updating settings is not yet implemented in the backend.");
    return newSettings; // Return the data to avoid breaking the UI flow.
};

const triggerBackup = async () => {
    // This correctly calls the POST endpoint from your SystemController.
    const response = await api.post(`${API_URL}/database/backup`);
    return response.data;
};

const settingsService = {
    getSettings,
    updateSettings,
    triggerBackup,
};

export default settingsService;