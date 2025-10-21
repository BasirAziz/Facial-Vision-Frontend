import React from 'react';
import { Table, Badge } from 'react-bootstrap';

const ShiftList = ({ shifts }) => {
    return (
        <Table striped bordered hover responsive className="bg-white">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Time</th>
                    <th>Days of Week</th>
                    <th>Type</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {shifts && shifts.map((shift) => (
                    <tr key={shift.id}>
                        <td>{shift.name}</td>
                        <td>{`${shift.startTime} - ${shift.endTime}`}</td>
                        <td>{shift.daysOfWeek}</td>
                        <td>{shift.type || 'N/A'}</td>
                        <td>
                            <Badge bg={shift.isActive ? 'success' : 'secondary'}>
                                {shift.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default ShiftList;
