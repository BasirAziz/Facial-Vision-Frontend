import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { createShift } from '../../features/shifts/shiftsSlice';

const AddShiftModal = ({ show, onHide }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: '',
        startTime: '09:00',
        endTime: '17:00',
        daysOfWeek: [],
    });

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleDayChange = (day) => {
        setFormData(prev => {
            const newDays = prev.daysOfWeek.includes(day)
                ? prev.daysOfWeek.filter(d => d !== day)
                : [...prev.daysOfWeek, day];
            return { ...prev, daysOfWeek: newDays };
        });
    };

    const handleSave = () => {
        if (formData.name && formData.daysOfWeek.length > 0) {
            const shiftData = {
                ...formData,
                daysOfWeek: formData.daysOfWeek.join(','),
            };
            dispatch(createShift(shiftData));
            onHide();
        } else {
            alert('Shift Name and at least one Day of the Week are required.');
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Add New Shift</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Shift Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} />
                    </Form.Group>
                    <Row>
                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>Start Time</Form.Label>
                                <Form.Control type="time" name="startTime" value={formData.startTime} onChange={handleChange} />
                            </Form.Group>
                        </Col>
                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>End Time</Form.Label>
                                <Form.Control type="time" name="endTime" value={formData.endTime} onChange={handleChange} />
                            </Form.Group>
                        </Col>
                    </Row>
                    <Form.Group className="mb-3">
                        <Form.Label>Days of Week</Form.Label>
                        <div>
                            {days.map(day => (
                                <Form.Check
                                    inline
                                    key={day}
                                    type="checkbox"
                                    id={`day-${day}`}
                                    label={day}
                                    checked={formData.daysOfWeek.includes(day)}
                                    onChange={() => handleDayChange(day)}
                                />
                            ))}
                        </div>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Cancel</Button>
                <Button variant="primary" onClick={handleSave}>Save Shift</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddShiftModal;
