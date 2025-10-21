import React from 'react';
import { Row, Col } from 'react-bootstrap';
import StatCard from './StatCard'; // Re-use the StatCard component
import { ShieldCheck, BarChart2, DollarSign } from 'lucide-react';

const AdminOverview = ({ overviewData }) => {
    if (!overviewData) {
        return null; // Don't render if data isn't available yet
    }

    return (
        <div className="mb-4">
            <h4>Super Admin Overview</h4>
            <Row>
                <Col md={4} className="mb-3">
                    <StatCard
                        title="System Health"
                        value={overviewData.systemHealth}
                        icon={<ShieldCheck size={30} />}
                        color={overviewData.systemHealth === 'Optimal' ? 'success' : 'danger'}
                    />
                </Col>
                <Col md={4} className="mb-3">
                    <StatCard
                        title="Payroll Summary"
                        value={overviewData.payrollSummary}
                        icon={<DollarSign size={30} />}
                        color="info"
                    />
                </Col>
                <Col md={4} className="mb-3">
                    <StatCard
                        title="Admin Activity"
                        value={`${overviewData.adminActivityToday} Actions Today`}
                        icon={<BarChart2 size={30} />}
                        color="warning"
                    />
                </Col>
            </Row>
        </div>
    );
};

export default AdminOverview;
