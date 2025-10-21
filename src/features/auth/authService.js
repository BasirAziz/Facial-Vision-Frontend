import api from '../../services/api';

// NOTE: The endpoint '/auth/login' might need to be adjusted
// to match your .NET Core API's authentication controller route.
const API_URL = '/auth/login';

const login = async (userData) => {
  const response = await api.post(API_URL, userData);
  if (response.data && response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('token');
};

const authService = {
  login,
  logout,
};

export default authService;
