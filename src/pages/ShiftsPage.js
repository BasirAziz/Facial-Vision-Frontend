import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import { fetchShifts, reset } from '../features/shifts/shiftsSlice';
import ShiftList from '../components/shifts/ShiftList';
import AddShiftModal from '../components/shifts/AddShiftModal';
import PageHeader from '../components/common/PageHeader';
import { PlusCircle } from 'lucide-react';

const ShiftsPage = () => {
    const dispatch = useDispatch();
    const [modalShow, setModalShow] = useState(false);

    const { items: shifts, isLoading, isError, message } = useSelector(
        (state) => state.shifts || { items: [], isLoading: true }
    );

    useEffect(() => {
        dispatch(fetchShifts());
        return () => {
            dispatch(reset());
        };
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader title="Shifts & Rules" subtitle="Manage employee work shifts and attendance policies" />
            <Row className="mb-3">
                <Col>
                    <Button variant="primary" onClick={() => setModalShow(true)}>
                        <PlusCircle size={20} className="me-2" />
                        Add New Shift
                    </Button>
                </Col>
            </Row>
            
            {isLoading && (
                <div className="text-center"><Spinner animation="border" /></div>
            )}

            {isError && <Alert variant="danger">{message}</Alert>}

            {!isLoading && !isError && shifts && (
                 <ShiftList shifts={shifts} />
            )}

            <AddShiftModal
                show={modalShow}
                onHide={() => setModalShow(false)}
            />
        </Container>
    );
};

export default ShiftsPage;

