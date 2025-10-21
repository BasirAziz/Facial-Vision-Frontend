import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import { fetchDevices, reset } from '../features/devices/deviceSlice';
import DeviceList from '../components/devices/DeviceList';
import AddDeviceModal from '../components/devices/AddDeviceModal';
import PageHeader from '../components/common/PageHeader';
import { toast } from 'react-toastify';
import { PlusCircle } from 'lucide-react';

const DeviceManagementPage = () => {
    const dispatch = useDispatch();
    const [modalShow, setModalShow] = useState(false);

    const { items: devices, isLoading, isError, message } = useSelector(
        (state) => state.devices || { items: [], isLoading: true }
    );

    useEffect(() => {
        dispatch(fetchDevices());
        return () => {
            dispatch(reset());
        };
    }, [dispatch]);

    // Effect to check for offline devices and trigger toast notifications
    useEffect(() => {
        if (devices) {
            const offlineDevices = devices.filter(device => device.status === 'Error');
            offlineDevices.forEach(device => {
                toast.error(`ALERT: Device "${device.name}" (${device.deviceIdCode}) is offline!`, {
                    toastId: `device-offline-${device.id}`, // Prevents duplicate toasts
                });
            });
        }
    }, [devices]);

    return (
        <Container fluid>
            <PageHeader 
                title="Device Management"
                subtitle="Monitor, configure, and manage all access devices"
            />
             <Row className="mb-3">
                <Col>
                    <Button variant="primary" onClick={() => setModalShow(true)}>
                        <PlusCircle size={20} className="me-2" />
                        Add New Device
                    </Button>
                </Col>
            </Row>

            {isLoading && (
                <div className="text-center mt-4">
                    <Spinner animation="border" />
                </div>
            )}
            
            {isError && <Alert variant="danger">{message}</Alert>}

            {!isLoading && !isError && devices && (
                <DeviceList devices={devices} />
            )}

            <AddDeviceModal
                show={modalShow}
                onHide={() => setModalShow(false)}
            />
        </Container>
    );
};

export default DeviceManagementPage;

