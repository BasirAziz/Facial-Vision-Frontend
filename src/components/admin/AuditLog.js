import React from 'react';
import { Card, Table } from 'react-bootstrap';

const AuditLog = ({ logs, isLoading }) => {
    return (
        <Card className="shadow-sm h-100">
            <Card.Header as="h5">Audit Log</Card.Header>
            <Card.Body style={{ overflowY: 'auto', maxHeight: '400px' }}>
                <Table responsive>
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>User</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* FIX: Changed log.user to log.username to match the backend API response */}
                        {logs && logs.map(log => (
                            <tr key={log.id}>
                                <td>{new Date(log.timestamp).toLocaleString()}</td>
                                <td>{log.username}</td>
                                <td>{log.action}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
};

export default AuditLog;
