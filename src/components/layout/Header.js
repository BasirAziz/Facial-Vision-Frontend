import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout, reset } from '../../features/auth/authSlice';
import useAuth from '../../hooks/useAuth';
import { Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { User, LogOut } from 'lucide-react';
import NotificationIcon from './NotificationIcon'; // MODIFICATION: Import the new component

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { username } = useAuth();

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate('/login');
  };

  return (
    <Navbar bg="white" expand="lg" className="top-header px-4 border-bottom shadow-sm">
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
        {/* MODIFICATION: Added align-items-center for better vertical alignment */}
        <Nav className="align-items-center">
          <NotificationIcon /> {/* MODIFICATION: Add the new component */}
          <NavDropdown title={<><User className="me-1" />{username}</>} id="basic-nav-dropdown" align="end">
            <NavDropdown.Item onClick={onLogout}>
              <LogOut size={16} className="me-2" /> Logout
            </NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Header;

