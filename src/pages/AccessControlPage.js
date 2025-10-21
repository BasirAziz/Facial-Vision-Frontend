import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { PlusCircle } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import TimeGroupList from '../features/access-control/TimeGroupList';
import AddTimeGroupModal from '../features/access-control/AddTimeGroupModal';
import { fetchTimeGroups, createTimeGroup } from '../features/access-control/accessControlSlice';

const AccessControlPage = () => {
    const dispatch = useDispatch();
    const { timeGroups, isLoading, isError, message } = useSelector((state) => state.accessControl);
    const [modalShow, setModalShow] = useState(false);

    useEffect(() => {
        dispatch(fetchTimeGroups());
    }, [dispatch]);

    const handleAddTimeGroup = (timeGroupData) => {
        dispatch(createTimeGroup(timeGroupData));
        setModalShow(false);
    };

    return (
        <Container fluid>
            <PageHeader title="Access Control Management" subtitle="Define time groups and access rules for personnel" />
            
            <div className="mb-3 d-flex justify-content-end">
                <Button onClick={() => setModalShow(true)}>
                    <PlusCircle size={18} className="me-2" />
                    Add New Time Group
                </Button>
            </div>

            {isLoading && (
                <div className="text-center">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </div>
            )}
            {isError && <Alert variant="danger">{message}</Alert>}
            {!isLoading && !isError && <TimeGroupList timeGroups={timeGroups} />}

            <AddTimeGroupModal
                show={modalShow}
                onHide={() => setModalShow(false)}
                onSave={handleAddTimeGroup}
            />
        </Container>
    );
};

export default AccessControlPage;