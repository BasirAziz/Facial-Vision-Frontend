import React, { useState, useEffect } from 'react';
import { Card, ListGroup } from 'react-bootstrap';
import { getRealtimeLogs } from '../../services/dashboardService';
import { Activity } from 'lucide-react';

const RealtimeLogFeed = () => {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        const fetchLogs = async () => {
            const logData = await getRealtimeLogs();
            setLogs(logData);
        };
        fetchLogs();
        // In a real app, you'd set up a WebSocket or polling here
    }, []);

    return (
        <Card className="shadow-sm border-0 h-100">
            <Card.Header className="fw-bold d-flex align-items-center">
                <Activity size={18} className="me-2" /> Real-time Logs
            </Card.Header>
            <Card.Body style={{ overflowY: 'auto', maxHeight: '350px' }}>
                <ListGroup variant="flush">
                    {logs.map(log => (
                        <ListGroup.Item key={log.id} className="d-flex justify-content-between align-items-start border-0 px-0">
                            <div className="ms-2 me-auto">
                                <div>{log.message}</div>
                            </div>
                            <small className="text-muted">{log.timestamp}</small>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card.Body>
        </Card>
    );
};

export default RealtimeLogFeed;