import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const LinkEmployeeModal = ({ show, onHide, onSave, user }) => {
    const [employeeId, setEmployeeId] = useState('');

    useEffect(() => {
        if (user) {
            setEmployeeId(user.employeeId || '');
        }
    }, [user]);

    const handleSave = () => {
        if (employeeId) {
            onSave(user.id, parseInt(employeeId, 10));
            onHide();
        } else {
            alert('Please enter an Employee ID.');
        }
    };

    if (!user) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Link Employee to User</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p>Link user <strong>{user.username}</strong> to an employee profile.</p>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Employee ID</Form.Label>
                        <Form.Control 
                            type="number" 
                            value={employeeId} 
                            onChange={(e) => setEmployeeId(e.target.value)} 
                            placeholder="Enter the Employee ID from the Personnel list" 
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleSave}>
                    Save Link
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default LinkEmployeeModal;