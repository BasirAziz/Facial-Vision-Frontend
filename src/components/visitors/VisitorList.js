import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { Trash2 } from 'lucide-react';

const VisitorList = ({ visitors }) => {
    return (
        <Table striped bordered hover responsive className="bg-white">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Purpose of Visit</th>
                    <th>Valid Until</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {visitors.map((visitor) => (
                    <tr key={visitor.id}>
                        <td>{visitor.name}</td>
                        <td>{visitor.purpose}</td>
                        <td>{new Date(visitor.validUntil).toLocaleString()}</td>
                        <td>
                            <Button variant="outline-danger" size="sm" onClick={() => alert('Revoke access functionality to be added.')}>
                                <Trash2 size={16} /> Revoke
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default VisitorList;