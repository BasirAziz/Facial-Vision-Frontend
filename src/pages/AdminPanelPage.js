import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import UserManagement from '../components/admin/UserManagement';
import AuditLog from '../components/admin/AuditLog';
import { fetchAppUsers, fetchAuditLogs } from '../features/admin/adminSlice';

const AdminPanelPage = () => {
    const dispatch = useDispatch();
    const { users, auditLogs, isLoading } = useSelector((state) => state.admin);

    useEffect(() => {
        dispatch(fetchAppUsers());
        dispatch(fetchAuditLogs());
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader title="Admin Panel" subtitle="Manage application users and review system audit logs" />
            <Row>
                <Col md={6}>
                    <UserManagement users={users} isLoading={isLoading} />
                </Col>
                <Col md={6}>
                    <AuditLog logs={auditLogs} isLoading={isLoading} />
                </Col>
            </Row>
        </Container>
    );
};

export default AdminPanelPage;