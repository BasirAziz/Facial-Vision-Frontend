import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { editPersonnel } from '../../features/personnel/personnelSlice';
import { fetchDepartments } from '../../features/departments/departmentSlice';

const EditPersonnelModal = ({ show, onHide, person }) => {
    const dispatch = useDispatch();
    const { items: departments, isLoading: departmentsLoading } = useSelector(state => state.department || { items: [] });
    const { isLoading } = useSelector(state => state.personnel);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        departmentId: '',
        jobTitle: '',
        isActive: true,
    });

    // MODIFICATION: Split useEffect into two separate hooks.

    // This effect runs only when the modal is shown to fetch departments.
    useEffect(() => {
        if (show) {
            dispatch(fetchDepartments());
        }
    }, [show, dispatch]);

    // This effect runs only when the selected 'person' changes, setting the initial form data.
    // It no longer depends on 'departments', so it won't reset the form after they load.
    useEffect(() => {
        if (person) {
            const department = departments?.find(d => d.name === person.departmentName);
            setFormData({
                firstName: person.firstName || '',
                lastName: person.lastName || '',
                departmentId: department?.id || '',
                jobTitle: person.jobTitle || '',
                isActive: person.isActive,
            });
        }
    }, [person, departments]); // Note: 'departments' is needed here to set the initial departmentId correctly

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSave = () => {
        if (person && formData.firstName && formData.lastName) {
            const personData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                departmentId: parseInt(formData.departmentId, 10),
                jobTitle: formData.jobTitle,
                isActive: formData.isActive
            };
            
            dispatch(editPersonnel({ id: person.id, personData }))
                .unwrap()
                .then(() => {
                    onHide(); 
                })
                .catch((error) => {
                    console.error("Failed to update personnel:", error);
                });
        }
    };

    if (!person) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Edit Personnel: {person.employeeCode}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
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
                    <Form.Group className="mb-3">
                        <Form.Label>Status</Form.Label>
                        <Form.Check type="switch" name="isActive" label={formData.isActive ? "Active" : "Inactive"} checked={formData.isActive} onChange={handleChange} />
                    </Form.Group>
                    <hr />
                    <h5>Verification Credentials (Enrolled on Device)</h5>
                    <Form.Group className="mb-3">
                        <Form.Label>RFID Card Number</Form.Label>
                        <Form.Control type="text" value={person.cardNumber || 'Not Enrolled'} readOnly disabled />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Device Password</Form.Label>
                        <Form.Control type="text" value={person.hasPassword ? 'Set' : 'Not Set'} readOnly disabled />
                    </Form.Group>
                     <Form.Group className="mb-3">
                        <Form.Label>Face ID</Form.Label>
                        <Form.Control type="text" value={person.hasFaceTemplate ? 'Enrolled' : 'Not Enrolled'} readOnly disabled />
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

export default EditPersonnelModal;

