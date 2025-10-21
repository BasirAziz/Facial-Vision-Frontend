import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, reset } from '../features/auth/authSlice';
import { Container, Row, Col, Card, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { LogIn } from 'lucide-react';
import FacialVisionLogo from '../assets/images/logo.png'; // Assuming you have a logo image

const LoginPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    const { username, password } = formData;

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (isError) {
            // You can use a toast notification here as well for consistency
            console.error(message);
        }

        if (isSuccess || user) {
            navigate('/'); // Redirect to dashboard on successful login
        }

        dispatch(reset());
    }, [user, isError, isSuccess, message, navigate, dispatch]);

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        const userData = {
            username,
            password,
        };
        dispatch(login(userData));
    };

    return (
        <div className="login-page-wrapper">
            <Container>
                <Row className="justify-content-center">
                    <Col md={6} lg={4}>
                        <Card className="shadow-lg">
                            <Card.Body className="p-4">
                                <div className="text-center mb-4">
                                    <img src={FacialVisionLogo} alt="FacialVision Logo" style={{ maxWidth: '150px' }} />
                                    <h3 className="mt-3">Welcome Back</h3>
                                    <p className="text-muted">Sign in to continue to FacialVision</p>
                                </div>
                                
                                {isError && <Alert variant="danger">{message || 'Invalid credentials'}</Alert>}

                                <Form onSubmit={onSubmit}>
                                    <Form.Group className="mb-3" controlId="username">
                                        <Form.Label>Username</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="username"
                                            value={username}
                                            onChange={onChange}
                                            placeholder="Enter your username"
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="password">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            name="password"
                                            value={password}
                                            onChange={onChange}
                                            placeholder="Enter your password"
                                            required
                                        />
                                    </Form.Group>

                                    <Button variant="primary" type="submit" className="w-100" disabled={isLoading}>
                                        {isLoading ? (
                                            <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                                        ) : (
                                            <>
                                                <LogIn size={18} className="me-2" />
                                                Sign In
                                            </>
                                        )}
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginPage;
