import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { createPersonnel, clearStatus } from '../../features/personnel/personnelSlice';
import { fetchDepartments } from '../../features/departments/departmentSlice';

const AddPersonnelModal = ({ show, onHide }) => {
    const dispatch = useDispatch();
    const { items: departments, isLoading: departmentsLoading } = useSelector(state => state.department || { items: [] });
    const { isError, message, isLoading } = useSelector(state => state.personnel);

    const [formData, setFormData] = useState({
        employeeCode: '',
        firstName: '',
        lastName: '',
        departmentId: '',
        jobTitle: '',
    });

    useEffect(() => {
        if (show) {
            // Use the safer clearStatus action to only reset error messages
            dispatch(clearStatus()); 
            setFormData({
                employeeCode: '',
                firstName: '',
                lastName: '',
                departmentId: '',
                jobTitle: '',
            });
            dispatch(fetchDepartments());
        }
    }, [show, dispatch]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        dispatch(createPersonnel(formData))
            .unwrap()
            .then(() => {
                onHide(); // Close modal only on success
            })
            .catch(() => {
                // Error is now handled by the slice and displayed via the Alert component
            });
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Add New Personnel</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {isError && <Alert variant="danger">{message}</Alert>}
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Employee Code</Form.Label>
                        <Form.Control type="text" name="employeeCode" value={formData.employeeCode} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Department</Form.Label>
                        {departmentsLoading ? <Spinner animation="border" size="sm" /> : (
                            <Form.Select name="departmentId" value={formData.departmentId} onChange={handleChange} required>
                                <option value="" disabled>Select a Department</option>
                                {departments && departments.map(dep => (
                                    <option key={dep.id} value={dep.id}>{dep.name}</option>
                                ))}
                            </Form.Select>
                        )}
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Job Title</Form.Label>
                        <Form.Control type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Cancel</Button>
                <Button variant="primary" onClick={handleSave} disabled={isLoading}>
                    {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Save Personnel'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddPersonnelModal;

