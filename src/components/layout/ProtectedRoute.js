import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import useAuth from '../../hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token } = useSelector((state) => state.auth);
  const location = useLocation();
  const { role } = useAuth();

  if (!token) {
    // Not logged in, redirect to login page
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  // If specific roles are required, check if the user's role is one of them
  if (allowedRoles && !allowedRoles.includes(role)) {
    // User does not have the required role, redirect to an unauthorized page
    // You can create an <Unauthorized /> page or redirect to the dashboard
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
