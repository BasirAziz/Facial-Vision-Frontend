import React, { useState } from 'react';
import { Card, Form, Button, Spinner } from 'react-bootstrap';

const ChangePasswordForm = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmPassword) {
            alert("New passwords do not match.");
            return;
        }
        setIsLoading(true);
        // In a real app, you would dispatch an action to change the password.
        console.log("Changing password...");
        setTimeout(() => {
            setIsLoading(false);
            alert('Password changed successfully!');
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        }, 1000);
    };

    return (
        <Card className="shadow-sm h-100">
            <Card.Header as="h5">Change Password</Card.Header>
            <Card.Body>
                <Form onSubmit={handleSave}>
                    <Form.Group className="mb-3" controlId="currentPassword">
                        <Form.Label>Current Password</Form.Label>
                        <Form.Control type="password" name="currentPassword" value={formData.currentPassword} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="newPassword">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="confirmPassword">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                    </Form.Group>
                    <Button variant="primary" type="submit" disabled={isLoading}>
                        {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Update Password'}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default ChangePasswordForm;