import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { PlusCircle } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import VisitorList from '../components/visitors/VisitorList';
import GenerateVisitorModal from '../components/visitors/GenerateVisitorModal';
import { fetchVisitors, createVisitor } from '../features/visitors/visitorSlice';

const VisitorAccessPage = () => {
    const dispatch = useDispatch();
    const { visitors, isLoading, isError, message } = useSelector((state) => state.visitors);
    const [modalShow, setModalShow] = useState(false);
    const [newVisitor, setNewVisitor] = useState(null);

    useEffect(() => {
        dispatch(fetchVisitors());
    }, [dispatch]);

    const handleGenerateVisitor = (visitorData) => {
        dispatch(createVisitor(visitorData)).then(action => {
            // After creating the visitor, show the modal with the QR code
            if (action.meta.requestStatus === 'fulfilled') {
                setNewVisitor(action.payload);
                setModalShow(true);
            }
        });
    };

    const handleCloseModal = () => {
        setModalShow(false);
        setNewVisitor(null); // Clear the new visitor data when closing the modal
    };

    return (
        <Container fluid>
            <PageHeader title="QR Visitor Access" subtitle="Generate and manage temporary access for visitors" />
            
            <div className="mb-3 d-flex justify-content-end">
                <Button onClick={() => handleGenerateVisitor({ name: 'New Visitor', purpose: 'Meeting', validUntil: new Date().toISOString().slice(0, 16) })}>
                    <PlusCircle size={18} className="me-2" />
                    Generate Visitor Pass
                </Button>
            </div>

            {isLoading && !visitors.length ? (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            ) : isError ? (
                <Alert variant="danger">{message}</Alert>
            ) : (
                <VisitorList visitors={visitors} />
            )}

            {newVisitor && (
                <GenerateVisitorModal
                    show={modalShow}
                    onHide={handleCloseModal}
                    visitor={newVisitor}
                />
            )}
        </Container>
    );
};

export default VisitorAccessPage;