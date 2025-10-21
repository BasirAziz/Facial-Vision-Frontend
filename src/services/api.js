import axios from 'axios';

// Create a new Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5249/api', // Your backend API URL
});

// --- KEY FIX: Add a request interceptor ---
// This interceptor runs before every request is sent.
api.interceptors.request.use(
  (config) => {
    // Get the token from local storage
    const token = localStorage.getItem('token');
    
    // If the token exists, add it to the Authorization header
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    return config; // Continue with the request
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

// --- RECOMMENDED: Add a response interceptor for global error handling ---
// This interceptor runs after a response is received.
api.interceptors.response.use(
  (response) => {
    // If the request was successful, just return the response
    return response;
  },
  (error) => {
    // Check if the error is a 401 Unauthorized response
    if (error.response && error.response.status === 401) {
      console.error('[Axios Interceptor] Unauthorized request. Logging out.');
      
      // Clear the invalid token and user data from storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Redirect to the login page
      window.location.href = '/login';
    }
    
    // Return the error for the component to handle if needed
    return Promise.reject(error);
  }
);

export default api;

