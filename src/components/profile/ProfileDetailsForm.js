import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Spinner } from 'react-bootstrap';

const ProfileDetailsForm = ({ currentUser }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (currentUser) {
            setFormData({
                username: currentUser.username,
                email: `${currentUser.username}@example.com`, // Mock email
            });
        }
    }, [currentUser]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // In a real app, you would dispatch an action to update user details.
        console.log("Saving profile details:", formData);
        setTimeout(() => {
            setIsLoading(false);
            alert('Profile details updated successfully!');
        }, 1000);
    };

    return (
        <Card className="shadow-sm h-100">
            <Card.Header as="h5">Your Details</Card.Header>
            <Card.Body>
                <Form onSubmit={handleSave}>
                    <Form.Group className="mb-3" controlId="profileUsername">
                        <Form.Label>Username</Form.Label>
                        <Form.Control type="text" name="username" value={formData.username} onChange={handleChange} readOnly />
                        <Form.Text className="text-muted">Username cannot be changed.</Form.Text>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="profileEmail">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} />
                    </Form.Group>
                    <Button variant="primary" type="submit" disabled={isLoading}>
                        {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Changes'}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default ProfileDetailsForm;
