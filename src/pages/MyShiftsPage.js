import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Spinner } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import MyShiftsList from '../components/user/MyShiftsList';
import { fetchMyShifts } from '../features/user/userSlice';

const MyShiftsPage = () => {
    const dispatch = useDispatch();
    const { myShifts, isLoading } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(fetchMyShifts());
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader title="My Shifts" subtitle="Your upcoming shift schedule" />
            {isLoading ? (
                <div className="text-center"><Spinner animation="border" /></div>
            ) : (
                <MyShiftsList shifts={myShifts} />
            )}
        </Container>
    );
};

export default MyShiftsPage;