import React from 'react';
import { Table, Badge } from 'react-bootstrap';

const AttendanceLogTable = ({ logs }) => {
    // This component is now designed to display raw punch logs, not daily summaries.
    const getPunchTypeBadge = (punchType) => {
        switch (punchType?.toUpperCase()) {
            case 'IN': return 'success';
            case 'OUT': return 'info';
            default: return 'secondary';
        }
    };

    return (
        <Table striped bordered hover responsive className="bg-white">
            <thead>
                <tr>
                    {/* UPDATE: Changed columns to match the raw log data from the API */}
                    <th>Employee Name</th>
                    <th>Timestamp</th>
                    <th>Punch Type</th>
                    <th>Device Name</th>
                    <th>Verification Method</th>
                </tr>
            </thead>
            <tbody>
                {/* FIX: Update component to use the correct property names from the AttendanceLogDto */}
                {logs && logs.length > 0 ? logs.map((log) => (
                    <tr key={log.id}>
                        <td>{log.employeeName || `Employee ID: ${log.employeeId}`}</td>
                        <td>{new Date(log.timestamp).toLocaleString()}</td>
                        <td>
                            <Badge bg={getPunchTypeBadge(log.punchType)}>
                                {log.punchType}
                            </Badge>
                        </td>
                        <td>{log.deviceName || `Device ID: ${log.deviceId}`}</td>
                        <td>{log.verificationMethod}</td>
                    </tr>
                )) : (
                    <tr>
                        <td colSpan="5" className="text-center">No records found for this date.</td>
                    </tr>
                )}
            </tbody>
        </Table>
    );
};

export default AttendanceLogTable;
