// biometric-access-frontend/src/features/auth/Login.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login, reset } from './authSlice';
import { Form, Button, Container, Row, Col, Card, Alert, Spinner } from 'react-bootstrap';
import jwt_decode from 'jwt-decode';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const { username, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isError) {
            console.error(message);
        }

        if (isSuccess || user) {
            navigate('/dashboard');
        }

        return () => {
            dispatch(reset());
        }
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(login(formData));
    };

    const handleDeveloperLogin = () => {
        // --- HOW TO LOG IN AS DIFFERENT ROLES ---
        // To test a different role, comment out the active token and
        // uncomment the one you want to use. Then click the "Dev Login (Bypass)" button.

        // --- FAKE TOKENS FOR TESTING ---

        // 1. SUPERADMIN TOKEN (can see everything)
        //const fakeToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdXBlcmFkbWluIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoic3VwZXJhZG1pbiIsImlhdCI6MTY1OTQ4MjQwMH0.oZ-yADR_b2T2sL2u-m4R2i2f2t4W6y8s0z0q0e1aBwM";

        // 2. ADMIN TOKEN (can see admin links, but not superadmin links)
        //const fakeToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6ImFkbWluIiwiaWF0IjoxNjU5NDgyNDAwfQ.x-yZ_aBcDeFgHiJkLmNoPqRsTuVwXyZ_aBcDeFgHiJk";
        
        // 3. USER TOKEN (can only see user-specific links)
       const fakeToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoidXNlciIsImlhdCI6MTY1OTQ4MjQwMH0.aBcDeFgHiJkLmNoPqRsTuVwXyZ_aBcDeFgHiJkLmNoPq";


        // This part dispatches the login action with the selected fake token
        dispatch({
            type: 'auth/login/fulfilled',
            payload: { user: jwt_decode(fakeToken), token: fakeToken }
        });
    };

    return (
        <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
            <Row>
                <Col md={12}>
                    <Card style={{ width: '25rem' }} className="p-4 shadow-lg border-0 rounded-3">
                        <Card.Body>
                            <h2 className="text-center mb-4 fw-bold">Facial Vision Login</h2>
                            {isError && <Alert variant="danger">{message}</Alert>}
                            <Form onSubmit={onSubmit}>
                                <Form.Group className="mb-3" controlId="username">
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="username"
                                        value={username}
                                        onChange={onChange}
                                        required
                                        placeholder="Enter your username"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-4" controlId="password">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={password}
                                        onChange={onChange}
                                        required
                                        placeholder="Enter your password"
                                    />
                                </Form.Group>
                                <Button variant="primary" type="submit" className="w-100" disabled={isLoading}>
                                    {isLoading ? <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> : 'Sign In'}
                                </Button>
                            </Form>
                            
                            <Button variant="secondary" onClick={handleDeveloperLogin} className="w-100 mt-2">
                                Dev Login (Bypass)
                            </Button>

                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;
