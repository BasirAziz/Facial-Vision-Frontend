import api from './api';

const login = async (username, password) => {
  try {
    const response = await api.post('/Auth/login', {
      username,
      password,
    });

    // On successful login, store the token and user data
    if (response.data && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    console.error('Login failed in authService:', error.response?.data?.message || error.message);
    throw error;
  }
};

const logout = () => {
  // Clear token and user info from storage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error("Failed to parse user data from localStorage", error);
    return null;
  }
};

const authService = {
  login,
  logout,
  getCurrentUser,
};

export default authService;

