import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Form, Button, Spinner } from 'react-bootstrap';
import { saveSettings } from '../../features/settings/settingsSlice';

const IPConfig = ({ settings }) => {
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.settings);
    const [formData, setFormData] = useState(settings);

    useEffect(() => {
        setFormData(settings);
    }, [settings]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        dispatch(saveSettings(formData));
    };

    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Network Configuration</Card.Header>
            <Card.Body>
                <Form onSubmit={handleSave}>
                    <Form.Group className="mb-3" controlId="ipAddress">
                        <Form.Label>IP Address</Form.Label>
                        <Form.Control type="text" name="ipAddress" value={formData.ipAddress || ''} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="subnetMask">
                        <Form.Label>Subnet Mask</Form.Label>
                        <Form.Control type="text" name="subnetMask" value={formData.subnetMask || ''} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="gateway">
                        <Form.Label>Default Gateway</Form.Label>
                        <Form.Control type="text" name="gateway" value={formData.gateway || ''} onChange={handleChange} />
                    </Form.Group>
                    <Button variant="primary" type="submit" disabled={isLoading}>
                        {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Network Settings'}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default IPConfig;
