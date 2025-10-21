import React from 'react';
import { NavLink } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import { sidebarConfig } from '../../config/sidebarConfig'; // <-- IMPORT CONFIG
import useAuth from '../../hooks/useAuth'; // <-- IMPORT AUTH HOOK
import logo from '../../assets/images/logo.png';

const Sidebar = () => {
  const { role } = useAuth(); // Get the user's role

  return (
    <div className="sidebar bg-light">
      <div className="sidebar-header d-flex align-items-center justify-content-center">
        <img src={logo} alt="BioSecure Logo" style={{ height: '80px', marginRight: '10px' }} />
      
      </div>
      <Nav className="flex-column pt-3">
        {/* Filter and map over the config array */}
        {sidebarConfig
          .filter(item => item.roles.includes(role))
          .map(item => (
            <Nav.Item key={item.path}>
              <NavLink to={item.path} className="nav-link">
                {item.icon} {item.label}
              </NavLink>
            </Nav.Item>
          ))}
      </Nav>
    </div>
  );
};

export default Sidebar;