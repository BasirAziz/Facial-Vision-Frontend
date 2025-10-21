import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDevices } from '../../features/devices/deviceSlice';
import personnelService from '../../services/personnelService';
import { updateDeviceAccess } from '../../features/personnel/personnelSlice';

const AccessControlModal = ({ show, onHide, person }) => {
    const dispatch = useDispatch();
    // FINAL FIX: Correctly select the 'items' from the state and provide a default.
    const { items: devices, isLoading: devicesLoading } = useSelector((state) => state.devices) || { items: [] };
    const [selectedDevices, setSelectedDevices] = useState(new Set());
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (show && person) {
            dispatch(fetchDevices());
            
            setIsLoading(true);
            personnelService.getEmployeeDeviceAccess(person.id)
                .then(accessibleDeviceIds => {
                    setSelectedDevices(new Set(accessibleDeviceIds));
                    setIsLoading(false);
                });
        }
    }, [show, person, dispatch]);

    const handleCheckboxChange = (deviceId) => {
        const newSelection = new Set(selectedDevices);
        if (newSelection.has(deviceId)) {
            newSelection.delete(deviceId);
        } else {
            newSelection.add(deviceId);
        }
        setSelectedDevices(newSelection);
    };

    const handleSave = () => {
        if (person) {
            dispatch(updateDeviceAccess({ employeeId: person.id, deviceIds: Array.from(selectedDevices) }))
                .then(() => {
                    onHide();
                });
        }
    };

    if (!person) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Manage Device Access for {person.firstName}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {isLoading || devicesLoading ? (
                    <div className="text-center"><Spinner animation="border" /></div>
                ) : (
                    <Form>
                        <p>Select the devices this employee can access:</p>
                        {devices && devices.map(device => (
                            <Form.Check 
                                type="checkbox"
                                key={device.id}
                                id={`device-check-${device.id}`}
                                label={`${device.name} (${device.deviceIdCode})`}
                                checked={selectedDevices.has(device.id)}
                                onChange={() => handleCheckboxChange(device.id)}
                            />
                        ))}
                    </Form>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleSave}>
                    Save Access Rules
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AccessControlModal;

