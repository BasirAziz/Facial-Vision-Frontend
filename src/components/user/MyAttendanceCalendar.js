import React from 'react';
import { Card, Table, Badge } from 'react-bootstrap';

const MyAttendanceCalendar = ({ attendanceData }) => {
    // Log the received data to the browser console for debugging
    console.log("MyAttendanceCalendar received data:", attendanceData);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'On-Time': return 'success';
            case 'Late': return 'warning';
            case 'Absent': return 'danger';
            default: return 'secondary';
        }
    };

    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Recent Attendance</Card.Header>
            <Card.Body>
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* FIX: Add a check to see if the array is empty and display a message */}
                        {attendanceData && attendanceData.length > 0 ? (
                            attendanceData.map((log, index) => (
                                <tr key={index}>
                                    <td>{new Date(log.date).toLocaleDateString()}</td>
                                    <td><Badge bg={getStatusBadge(log.status)}>{log.status}</Badge></td>
                                    <td>{log.checkIn || 'N/A'}</td>
                                    <td>{log.checkOut || 'N/A'}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">No attendance records found.</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </Card.Body>
        </Card>
    );
};

export default MyAttendanceCalendar;