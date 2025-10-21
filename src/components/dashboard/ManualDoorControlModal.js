import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDevices, unlockDeviceDoor } from '../../features/devices/deviceSlice';

const ManualDoorControlModal = ({ show, onHide }) => {
    const dispatch = useDispatch();
    const [selectedDevice, setSelectedDevice] = useState('');
    
    const { items: devices, isLoading } = useSelector((state) => state.devices || { items: [] });

    useEffect(() => {
        if (show) {
            dispatch(fetchDevices());
        }
    }, [show, dispatch]);

    const handleUnlock = () => {
        if (selectedDevice) {
            dispatch(unlockDeviceDoor(selectedDevice));
            onHide(); // Close the modal after sending the command
        } else {
            alert('Please select a device to unlock.');
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Manual Door Control</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {isLoading ? (
                    <div className="text-center"><Spinner animation="border" /></div>
                ) : (
                    <Form>
                        <Form.Group>
                            <Form.Label>Select Device to Unlock</Form.Label>
                            <Form.Select 
                                value={selectedDevice} 
                                onChange={(e) => setSelectedDevice(e.target.value)}
                            >
                                <option value="">-- Choose a device --</option>
                                {devices.filter(d => d.status === 'Healthy').map(device => (
                                    <option key={device.id} value={device.deviceIdCode}>
                                        {device.name} ({device.deviceIdCode})
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        {devices.filter(d => d.status === 'Healthy').length === 0 && (
                            <Alert variant="warning" className="mt-3">
                                No online devices available to unlock.
                            </Alert>
                        )}
                    </Form>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button 
                    variant="primary" 
                    onClick={handleUnlock} 
                    disabled={!selectedDevice || isLoading}
                >
                    Unlock Door
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ManualDoorControlModal;
