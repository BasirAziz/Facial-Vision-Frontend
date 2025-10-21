import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Spinner, Alert } from 'react-bootstrap';
import PageHeader from '../components/common/PageHeader';
import AuditLogTable from '../components/audit/AuditLogTable';
import { fetchAuditLogs } from '../features/admin/adminSlice';

const AuditLogsPage = () => {
    const dispatch = useDispatch();
    // We can reuse the admin slice as it already handles audit logs
    const { auditLogs, isLoading, isError, message } = useSelector((state) => state.admin);

    useEffect(() => {
        dispatch(fetchAuditLogs());
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader title="System Audit Logs" subtitle="Review all critical actions performed by users" />

            {isLoading && !auditLogs.length ? (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            ) : isError ? (
                <Alert variant="danger">{message}</Alert>
            ) : (
                <AuditLogTable logs={auditLogs} />
            )}
        </Container>
    );
};

export default AuditLogsPage;