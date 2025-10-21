import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const AddTimeGroupModal = ({ show, onHide, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        if (formData.name && formData.description) {
            onSave(formData);
            onHide();
            setFormData({ name: '', description: '' });
        } else {
            alert('Please fill all fields.');
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Add New Time Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3" controlId="formTimeGroupName">
                        <Form.Label>Time Group Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Weekday Office Hours" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formTimeGroupDescription">
                        <Form.Label>Description</Form.Label>
                        <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} placeholder="e.g., Mon-Fri, 9:00 AM - 5:00 PM" />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleSave}>
                    Save Time Group
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddTimeGroupModal;