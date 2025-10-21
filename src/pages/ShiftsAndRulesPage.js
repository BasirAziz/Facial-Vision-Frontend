import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { PlusCircle } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import ShiftList from '../components/shifts/ShiftList';
import AddShiftModal from '../components/shifts/AddShiftModal';
import { fetchShifts, createShift } from '../features/shifts/shiftsSlice';

const ShiftsAndRulesPage = () => {
    const dispatch = useDispatch();
    const { shifts, isLoading, isError, message } = useSelector((state) => state.shifts);
    const [modalShow, setModalShow] = useState(false);

    useEffect(() => {
        dispatch(fetchShifts());
    }, [dispatch]);

    const handleAddShift = (shiftData) => {
        dispatch(createShift(shiftData));
        setModalShow(false);
    };

    return (
        <Container fluid>
            <PageHeader title="Shifts & Rules" subtitle="Define work shifts and attendance policies" />
            
            <div className="mb-3 d-flex justify-content-end">
                <Button onClick={() => setModalShow(true)}>
                    <PlusCircle size={18} className="me-2" />
                    Add New Shift
                </Button>
            </div>

            {isLoading && (
                <div className="text-center">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </div>
            )}
            {isError && <Alert variant="danger">{message}</Alert>}
            {!isLoading && !isError && <ShiftList shifts={shifts} />}

            <AddShiftModal
                show={modalShow}
                onHide={() => setModalShow(false)}
                onSave={handleAddShift}
            />
        </Container>
    );
};

export default ShiftsAndRulesPage;
