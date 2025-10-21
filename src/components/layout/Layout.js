import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
// NEW: Import react-toastify components
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for styling

const Layout = () => {
    return (
        <div className="d-flex">
            <Sidebar />
            <div className="flex-grow-1">
                <Header />
                <main className="p-4">
                    <Outlet />
                </main>
            </div>
            {/* NEW: Add the ToastContainer to the root of your app layout */}
            {/* This component will render all the toast notifications */}
            <ToastContainer
                position="top-right"
                autoClose={5000} // Notifications will close after 5 seconds
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
        </div>
    );
};

export default Layout;