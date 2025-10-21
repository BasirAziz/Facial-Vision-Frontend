import { useSelector } from 'react-redux';
import jwt_decode from 'jwt-decode';

const useAuth = () => {
  const { token } = useSelector((state) => state.auth);

  if (!token) {
    return { username: '', role: 'user', roles: ['user'], isAdmin: false, isSuperAdmin: false };
  }

  const decoded = jwt_decode(token);
  const roleClaim = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role;
  const roles = Array.isArray(roleClaim) ? roleClaim : [roleClaim];

  // FIX: Check for "Super Admin" (with space) to match the backend role name
  const isSuperAdmin = roles.includes('Super Admin'); 
  const isAdmin = roles.includes('Admin');
  
  let role = 'user';
  if (isSuperAdmin) {
    role = 'superadmin'; // Keep internal role name consistent (lowercase)
  } else if (isAdmin) {
    role = 'admin';
  }

  return { 
    username: decoded.sub || 'User', 
    role, 
    roles,
    isAdmin, 
    isSuperAdmin 
  };
};

export default useAuth;