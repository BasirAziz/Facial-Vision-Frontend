import React from 'react';
import { Card, ListGroup } from 'react-bootstrap';

const MyShiftsList = ({ shifts }) => {
    // Log the received data to the browser console for debugging
    console.log("MyShiftsList received data:", shifts);

    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Upcoming Shifts</Card.Header>
            <ListGroup variant="flush">
                {/* FIX: Add a check to see if the array is empty and display a message */}
                {shifts && shifts.length > 0 ? (
                    shifts.map((shift, index) => (
                        <ListGroup.Item key={index}>
                            <div className="d-flex w-100 justify-content-between">
                                <h6 className="mb-1">{shift.shiftName}</h6>
                                <small>{new Date(shift.date).toLocaleDateString()}</small>
                            </div>
                            <p className="mb-1">Scheduled Time: {shift.time}</p>
                        </ListGroup.Item>
                    ))
                ) : (
                    <ListGroup.Item className="text-center">No upcoming shifts found.</ListGroup.Item>
                )}
            </ListGroup>
        </Card>
    );
};

export default MyShiftsList;