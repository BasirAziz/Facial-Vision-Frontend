import React from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import PageHeader from '../common/PageHeader';
import StatCard from '../common/StatCard';
import { Clock, Calendar, AlertTriangle } from 'lucide-react';

const UserDashboard = () => {
    return (
        <Container fluid>
            <PageHeader title="My Dashboard" subtitle="Your personal attendance and shift overview" />
            <Row className="mb-4">
                <Col md={6} className="mb-3">
                    <StatCard title="My Today Attendance" value="Present" icon={<Calendar size={30} />} color="success" />
                </Col>
                <Col md={6} className="mb-3">
                    <StatCard title="My Shift Schedule" value="9:00 AM - 5:00 PM" icon={<Clock size={30} />} color="info" />
                </Col>
            </Row>
            <Row>
                <Col>
                    <Alert variant="warning">
                        <Alert.Heading>
                            <AlertTriangle className="me-2" /> Exception Notice
                        </Alert.Heading>
                        <p>You were marked as 'Late' on July 2, 2025. Please contact HR if this is incorrect.</p>
                    </Alert>
                </Col>
            </Row>
        </Container>
    );
};

export default UserDashboard;