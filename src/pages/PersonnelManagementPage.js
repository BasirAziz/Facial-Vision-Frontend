import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Row, Col, Button, Spinner, Alert, Form } from 'react-bootstrap';
import { fetchPersonnel, reset } from '../features/personnel/personnelSlice';
import PersonnelList from '../components/personnel/PersonnelList';
import AddPersonnelModal from '../components/personnel/AddPersonnelModal';
import PageHeader from '../components/common/PageHeader';
import { PlusCircle, Search } from 'lucide-react';

const PersonnelManagementPage = () => {
    const dispatch = useDispatch();
    const [modalShow, setModalShow] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const { items: personnel, isLoading, isError, message } = useSelector(
        (state) => state.personnel || { items: [], isLoading: true }
    );

    useEffect(() => {
        // Pass the search term to the fetchPersonnel action.
        // This will now trigger a re-fetch whenever the search term changes.
        dispatch(fetchPersonnel(searchTerm));
    }, [dispatch, searchTerm]);

    // Reset state on component unmount to avoid stale data on other pages.
    useEffect(() => {
        return () => {
            dispatch(reset());
        }
    }, [dispatch]);

    return (
        <Container fluid>
            <PageHeader 
                title="Personnel Management" 
                subtitle="Add, edit, and manage all employees" 
            />
            <Row className="mb-3 align-items-center">
                <Col md={6}>
                    <Button variant="primary" onClick={() => setModalShow(true)}>
                        <PlusCircle size={20} className="me-2" />
                        Add New Personnel
                    </Button>
                </Col>
                <Col md={6}>
                    <Form.Group className="d-flex align-items-center position-relative">
                         <Search size={20} className="text-muted position-absolute ms-3" style={{ pointerEvents: 'none' }} />
                        <Form.Control
                            type="text"
                            className="ps-5" // Add padding to make space for the icon
                            placeholder="Search by name or employee code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Form.Group>
                </Col>
            </Row>
            
            {isLoading && (
                <div className="text-center"><Spinner animation="border" /></div>
            )}

            {isError && !isLoading && <Alert variant="danger">{message}</Alert>}

            {!isLoading && !isError && (
                 <PersonnelList personnel={personnel} />
            )}

            <AddPersonnelModal
                show={modalShow}
                onHide={() => setModalShow(false)}
            />
        </Container>
    );
};

export default PersonnelManagementPage;

