import api from './api';

// The endpoint '/Reports/generate' must match your Swagger UI.
const API_URL = '/Reports/generate';

// This service now has a single function that matches your backend controller.
const generateReport = async (requestBody) => {
    console.log("API CALL: Generating report with options:", requestBody);
    // This will make a POST request with the report options in the body.
    const response = await api.post(API_URL, requestBody);
    return response.data;
};

const reportsService = {
    generateReport,
};

export default reportsService;