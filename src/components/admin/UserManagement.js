import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Card, Table, Button } from 'react-bootstrap';
import { UserPlus, Edit } from 'lucide-react';
import LinkEmployeeModal from './LinkEmployeeModal'; // <-- IMPORT
import { linkEmployeeToUser } from '../../features/admin/adminSlice'; // <-- IMPORT

const UserManagement = ({ users, isLoading }) => {
    const dispatch = useDispatch();
    const [modalShow, setModalShow] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const handleEditClick = (user) => {
        setSelectedUser(user);
        setModalShow(true);
    };

    const handleSaveLink = (userId, employeeId) => {
        dispatch(linkEmployeeToUser({ userId, employeeId }));
    };

    return (
        <>
            <Card className="shadow-sm h-100">
                <Card.Header as="h5" className="d-flex justify-content-between align-items-center">
                    Application Users
                    <Button variant="outline-primary" size="sm"><UserPlus size={16} className="me-1" /> Add User</Button>
                </Card.Header>
                <Card.Body>
                    <Table responsive>
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Role</th>
                                <th>Linked Employee ID</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.username}</td>
                                    <td>{user.role}</td>
                                    <td>{user.employeeId || 'N/A'}</td>
                                    <td>
                                        <Button variant="link" size="sm" onClick={() => handleEditClick(user)}>
                                            <Edit size={16} /> Link Employee
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            <LinkEmployeeModal
                show={modalShow}
                onHide={() => setModalShow(false)}
                user={selectedUser}
                onSave={handleSaveLink}
            />
        </>
    );
};

export default UserManagement;