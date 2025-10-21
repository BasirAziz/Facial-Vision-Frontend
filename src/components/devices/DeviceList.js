import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Table, Badge, Dropdown } from 'react-bootstrap';
import { Edit, MoreVertical, KeyRound } from 'lucide-react';
import EditDeviceModal from './EditDeviceModal';
import { unlockDeviceDoor } from '../../features/devices/deviceSlice';

const DeviceList = ({ devices }) => {
    const dispatch = useDispatch();
    const [editModalShow, setEditModalShow] = useState(false);
    const [selectedDevice, setSelectedDevice] = useState(null);

    const handleEditClick = (device) => {
        setSelectedDevice(device);
        setEditModalShow(true);
    };

    const handleUnlockClick = (deviceIdCode) => {
        if (window.confirm(`Are you sure you want to remotely unlock the door for device ${deviceIdCode}?`)) {
            dispatch(unlockDeviceDoor(deviceIdCode));
        }
    };

    // A helper to determine the badge color based on status
    const getStatusBadgeVariant = (status) => {
        switch (status) {
            case 'Healthy':
                return 'success';
            case 'Warning':
                return 'warning';
            case 'Error':
                return 'danger';
            default:
                return 'secondary';
        }
    };

    return (
        <>
            <Table striped bordered hover responsive className="bg-white">
                <thead>
                    <tr>
                        <th>Device Code</th>
                        <th>Name</th>
                        <th>IP Address</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {devices && devices.map((device) => (
                        <tr key={device.id}>
                            <td>{device.deviceIdCode}</td>
                            <td>{device.name}</td>
                            <td>{device.ipAddress || 'N/A'}</td>
                            <td>
                                <Badge bg={getStatusBadgeVariant(device.status)} title={device.statusMessage || device.status}>
                                    {device.status}
                                </Badge>
                            </td>
                            <td>
                                <Dropdown>
                                    <Dropdown.Toggle variant="outline-secondary" size="sm" id={`dropdown-device-${device.id}`}>
                                        <MoreVertical size={16} />
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu>
                                        <Dropdown.Item onClick={() => handleEditClick(device)}>
                                            <Edit size={16} className="me-2" /> Edit Details
                                        </Dropdown.Item>
                                        
                                        {/* NEW: Unlock Door button */}
                                        <Dropdown.Item onClick={() => handleUnlockClick(device.deviceIdCode)}>
                                            <KeyRound size={16} className="me-2" /> Unlock Door
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <EditDeviceModal
                show={editModalShow}
                onHide={() => setEditModalShow(false)}
                device={selectedDevice}
            />
        </>
    );
};

export default DeviceList;
