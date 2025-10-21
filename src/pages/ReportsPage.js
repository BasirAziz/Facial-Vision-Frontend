import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import ReportGenerator from '../components/reports/ReportGenerator';

const ReportsPage = () => {
    return (
        <Container fluid>
            <PageHeader title="Generate Reports" subtitle="Create and download system data reports" />
            <Row>
                <Col>
                    <ReportGenerator />
                </Col>
            </Row>
        </Container>
    );
};

export default ReportsPage;