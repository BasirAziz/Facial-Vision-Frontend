import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!user) {
        // If the user is not logged in, redirect them to the login page.
        // We also pass the current location they were trying to access,
        // so we can redirect them back after a successful login.
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // If the user is logged in, render the component they were trying to access.
    return children;
};

export default ProtectedRoute;
