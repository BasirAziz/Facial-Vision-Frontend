import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import PageHeader from '../common/PageHeader';
import AdminDashboard from './AdminDashboard'; // Super admin sees everything the admin does
import StatCard from '../common/StatCard';
import { ShieldCheck, Activity, DollarSign } from 'lucide-react';

const SuperAdminDashboard = () => {
    return (
        <div>
            {/* Render the entire Admin Dashboard */}
            <AdminDashboard />

            {/* Add Super Admin specific widgets below */}
            <Container fluid className="mt-4">
                <PageHeader title="Super Admin Overview" />
                <Row>
                    <Col md={4} className="mb-3">
                        <StatCard title="System Health" value="Optimal" icon={<ShieldCheck size={30} />} color="success" />
                    </Col>
                    <Col md={4} className="mb-3">
                        <StatCard title="Payroll Summary" value="$125,430" icon={<DollarSign size={30} />} color="primary" />
                    </Col>
                    <Col md={4} className="mb-3">
                        <StatCard title="Admin Activity" value="12 Actions Today" icon={<Activity size={30} />} color="info" />
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default SuperAdminDashboard;
