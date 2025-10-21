import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { Edit, Trash2 } from 'lucide-react';

const TimeGroupList = ({ timeGroups }) => {
    return (
        <Table striped bordered hover responsive className="bg-white">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {timeGroups.map((group) => (
                    <tr key={group.id}>
                        <td>{group.name}</td>
                        <td>{group.description}</td>
                        <td>
                            <Button variant="outline-primary" size="sm" className="me-2">
                                <Edit size={16} />
                            </Button>
                            <Button variant="outline-danger" size="sm" onClick={() => alert('Delete functionality to be added.')}>
                                <Trash2 size={16} />
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default TimeGroupList;