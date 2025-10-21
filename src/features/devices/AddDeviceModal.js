import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { createDevice, clearDeviceStatus } from '../../features/devices/deviceSlice';

const AddDeviceModal = ({ show, onHide }) => {
    const dispatch = useDispatch();
    const { isLoading, isError, message } = useSelector((state) => state.devices);

    const [formData, setFormData] = useState({
        deviceIdCode: '',
        name: '',
        location: '',
        ipAddress: '',
    });

    useEffect(() => {
        if (show) {
            dispatch(clearDeviceStatus());
            setFormData({
                deviceIdCode: '',
                name: '',
                location: '',
                ipAddress: '',
            });
        }
    }, [show, dispatch]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        dispatch(createDevice(formData))
            .unwrap()
            .then(() => {
                onHide(); 
            })
            .catch((error) => {
                console.error("Failed to create device:", error);
            });
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Add New Device</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {isError && <Alert variant="danger">{message}</Alert>}
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Device ID Code</Form.Label>
                        <Form.Control type="text" name="deviceIdCode" value={formData.deviceIdCode} onChange={handleChange} required placeholder="e.g., D52426173FE95858" />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Device Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g., Main Entrance" />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Location</Form.Label>
                        <Form.Control type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g., Office Lobby" />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>IP Address (Optional)</Form.Label>
                        <Form.Control type="text" name="ipAddress" value={formData.ipAddress} onChange={handleChange} placeholder="e.g., 192.168.1.10" />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Cancel</Button>
                <Button variant="primary" onClick={handleSave} disabled={isLoading}>
                    {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Device'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddDeviceModal;

