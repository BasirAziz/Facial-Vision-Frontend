import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Table, Badge, Dropdown } from 'react-bootstrap';
import { Edit, Trash2, ShieldCheck, MoreVertical } from 'lucide-react';
import { removePersonnel, fetchPersonnel, editPersonnel } from '../../features/personnel/personnelSlice';
import EditPersonnelModal from './EditPersonnelModal';
import AccessControlModal from './AccessControlModal';

const PersonnelList = ({ personnel }) => {
    const dispatch = useDispatch();
    const [editModalShow, setEditModalShow] = useState(false);
    const [accessModalShow, setAccessModalShow] = useState(false);
    const [selectedPerson, setSelectedPerson] = useState(null);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this person?')) {
            dispatch(removePersonnel(id)).unwrap().then(() => dispatch(fetchPersonnel()));
        }
    };

    const handleEditClick = (person) => {
        setSelectedPerson(person);
        setEditModalShow(true);
    };

    const handleAccessClick = (person) => {
        setSelectedPerson(person);
        setAccessModalShow(true);
    };
    
    const handleSaveEdit = (id, personData) => {
        dispatch(editPersonnel({ id, personData }));
    };

    return (
        <>
            <Table striped bordered hover responsive className="bg-white">
                <thead>
                    <tr>
                        <th>Employee Code</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {personnel && personnel.map((person) => (
                        <tr key={person.id}>
                            <td>{person.employeeCode}</td>
                            <td>{`${person.firstName} ${person.lastName}`}</td>
                            <td>{person.departmentName}</td>
                            <td>
                                <Badge bg={person.isActive ? 'success' : 'danger'}>
                                    {person.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                            </td>
                            <td>
                                <Dropdown>
                                    <Dropdown.Toggle variant="outline-secondary" size="sm" id={`dropdown-${person.id}`}>
                                        <MoreVertical size={16} />
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu>
                                        <Dropdown.Item onClick={() => handleEditClick(person)}>
                                            <Edit size={16} className="me-2" /> Edit Profile
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={() => handleAccessClick(person)}>
                                            <ShieldCheck size={16} className="me-2" /> Manage Access
                                        </Dropdown.Item>
                                        <Dropdown.Divider />
                                        <Dropdown.Item onClick={() => handleDelete(person.id)} className="text-danger">
                                            <Trash2 size={16} className="me-2" /> Delete
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <EditPersonnelModal
                show={editModalShow}
                onHide={() => setEditModalShow(false)}
                person={selectedPerson}
                onSave={handleSaveEdit}
            />

            <AccessControlModal
                show={accessModalShow}
                onHide={() => setAccessModalShow(false)}
                person={selectedPerson}
            />
        </>
    );
};

export default PersonnelList;

