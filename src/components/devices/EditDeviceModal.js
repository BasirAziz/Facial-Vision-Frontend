import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { editDevice } from '../../features/devices/deviceSlice';

const EditDeviceModal = ({ show, onHide, device }) => {
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.devices);

    const [formData, setFormData] = useState({
        name: '',
        location: '',
        ipAddress: '',
    });

    useEffect(() => {
        if (device) {
            setFormData({
                name: device.name || '',
                location: device.location || '',
                ipAddress: device.ipAddress || '',
            });
        }
    }, [device]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        dispatch(editDevice({ id: device.id, deviceData: formData }))
            .unwrap()
            .then(() => {
                onHide(); // Close modal only on success
            })
            .catch((error) => {
                console.error("Failed to update device:", error);
            });
    };

    if (!device) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Edit Device: {device.deviceIdCode}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Device Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Location</Form.Label>
                        <Form.Control type="text" name="location" value={formData.location} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>IP Address</Form.Label>
                        <Form.Control type="text" name="ipAddress" value={formData.ipAddress} onChange={handleChange} />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Cancel</Button>
                <Button variant="primary" onClick={handleSave} disabled={isLoading}>
                    {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Changes'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EditDeviceModal;
