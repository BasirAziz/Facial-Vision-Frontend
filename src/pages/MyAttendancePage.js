import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Spinner } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import MyAttendanceCalendar from '../components/user/MyAttendanceCalendar';
import { fetchMyAttendance } from '../features/user/userSlice';

const MyAttendancePage = () => {
    const dispatch = useDispatch();
    const { myAttendance, isLoading } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(fetchMyAttendance());
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader title="My Attendance" subtitle="Your personal attendance record for the month" />
            {isLoading ? (
                <div className="text-center"><Spinner animation="border" /></div>
            ) : (
                <MyAttendanceCalendar attendanceData={myAttendance} />
            )}
        </Container>
    );
};

export default MyAttendancePage;