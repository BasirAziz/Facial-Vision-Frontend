import React, { useState } from 'react';
import { ListGroup, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { UserPlus, HardDrive, KeyRound } from 'lucide-react';
import ManualDoorControlModal from './ManualDoorControlModal'; // <-- Import the new modal

const QuickLinks = () => {
    // NEW: State to control the visibility of the new modal
    const [showUnlockModal, setShowUnlockModal] = useState(false);

    return (
        <>
            <Card>
                <Card.Header>
                    <Card.Title as="h5" className="mb-0">Quick Links</Card.Title>
                </Card.Header>
                <ListGroup variant="flush">
                    <ListGroup.Item as={Link} to="/personnel" action>
                        <UserPlus size={18} className="me-2" /> Add New Personnel
                    </ListGroup.Item>
                    <ListGroup.Item as={Link} to="/devices" action>
                        <HardDrive size={18} className="me-2" /> Manage Devices
                    </ListGroup.Item>
                    {/* NEW: Manual Door Control link */}
                    <ListGroup.Item action onClick={() => setShowUnlockModal(true)}>
                        <KeyRound size={18} className="me-2" /> Manual Door Control
                    </ListGroup.Item>
                </ListGroup>
            </Card>

            {/* NEW: Render the modal */}
            <ManualDoorControlModal 
                show={showUnlockModal}
                onHide={() => setShowUnlockModal(false)}
            />
        </>
    );
};

export default QuickLinks;
