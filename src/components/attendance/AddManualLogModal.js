import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const AddManualLogModal = ({ show, onHide, onSave }) => {
    const [formData, setFormData] = useState({
        employeeId: '',
        deviceIdCode: 'MANUAL-01', // Default device code for manual entries
        timestamp: new Date().toISOString().slice(0, 16), // Default to now
        punchType: 'IN',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        if (formData.employeeId && formData.timestamp && formData.punchType) {
            // FIX: Convert employeeId from a string to an integer before saving.
            const dataToSend = {
                ...formData,
                employeeId: parseInt(formData.employeeId, 10),
            };
            onSave(dataToSend);
            onHide();
        } else {
            alert('Please fill all required fields.');
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Add Manual Punch</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Employee ID</Form.Label>
                        <Form.Control type="number" name="employeeId" value={formData.employeeId} onChange={handleChange} placeholder="Enter Employee ID" required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Timestamp</Form.Label>
                        <Form.Control type="datetime-local" name="timestamp" value={formData.timestamp} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Punch Type</Form.Label>
                        <Form.Select name="punchType" value={formData.punchType} onChange={handleChange}>
                            <option value="IN">IN</option>
                            <option value="OUT">OUT</option>
                        </Form.Select>
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Device Code</Form.Label>
                        <Form.Control type="text" name="deviceIdCode" value={formData.deviceIdCode} onChange={handleChange} required />
                        <Form.Text className="text-muted">Device used for the punch. Use a code for a registered device.</Form.Text>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleSave}>
                    Save Punch
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddManualLogModal;