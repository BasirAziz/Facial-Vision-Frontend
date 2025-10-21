import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/dashboard/StatCard';
import AdminOverview from '../components/dashboard/AdminOverview';
import AttendanceChart from '../components/dashboard/AttendanceChart';
import DeviceHealthChart from '../components/dashboard/DeviceHealthChart';
import RealtimeLogFeed from '../components/dashboard/RealtimeLogFeed';
import QuickLinks from '../components/dashboard/Quicklinks';
import { fetchDashboardData, reset } from '../features/dashboard/dashboardSlice';
import { Users, Wifi, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const { stats, attendanceTrend, deviceHealth, adminOverview, isLoading, isError, message } = useSelector(
        (state) => state.dashboard || { isLoading: true }
    );

    useEffect(() => {
        dispatch(fetchDashboardData());
        const intervalId = setInterval(() => {
            dispatch(fetchDashboardData());
        }, 30000); 

        return () => {
            clearInterval(intervalId);
            dispatch(reset());
        };
    }, [dispatch]);

    if (isLoading && !stats) {
        return <div className="d-flex justify-content-center align-items-center vh-100"><Spinner animation="border" /></div>;
    }

    if (isError) {
        return <Container fluid><Alert variant="danger">{message}</Alert></Container>;
    }

    return (
        <Container fluid>
            <PageHeader title="Admin Dashboard" subtitle="System overview and real-time statistics" />
            
            {/* MODIFICATION: Wrap StatCards in a responsive Row */}
            {stats && (
                <Row className="mb-4">
                    <Col md={6} lg={4} className="mb-3">
                        <StatCard title="Total Registered Personnel" value={stats.totalUsers} icon={<Users size={30} />} color="primary" />
                    </Col>
                    <Col md={6} lg={4} className="mb-3">
                        <StatCard title="Device Online/Offline Stats" value={`${stats.onlineDevices} / ${stats.totalDevices}`} icon={<Wifi size={30} />} color="success" />
                    </Col>
                    <Col md={6} lg={4} className="mb-3">
                        <StatCard title="Exceptions Today" value={stats.exceptionsToday} icon={<AlertTriangle size={30} />} color="danger" />
                    </Col>
                </Row>
            )}

            {adminOverview && <AdminOverview overview={adminOverview} />}
            
            {/* MODIFICATION: Organize lower sections into a two-column layout */}
            <Row className="mb-4">
                <Col xl={8} className="mb-3">
                    <AttendanceChart data={attendanceTrend} />
                </Col>
                <Col xl={4} className="mb-3">
                    <DeviceHealthChart data={deviceHealth} />
                </Col>
            </Row>
            <Row>
                <Col xl={8} className="mb-3">
                    <RealtimeLogFeed />
                </Col>
                <Col xl={4} className="mb-3">
                    <QuickLinks />
                </Col>
            </Row>
        </Container>
    );
};

export default AdminDashboard;

