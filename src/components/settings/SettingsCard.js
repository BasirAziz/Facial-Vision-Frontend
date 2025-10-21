import React from 'react';
import { Card, Button } from 'react-bootstrap';

const SettingsCard = ({ icon, title, description, buttonText, buttonVariant, onClick }) => {
    return (
        <Card className="shadow-sm h-100">
            <Card.Body className="d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                    <div className={`icon-circle bg-${buttonVariant}-light text-${buttonVariant} me-3`}>
                        {icon}
                    </div>
                    <Card.Title as="h5" className="mb-0">{title}</Card.Title>
                </div>
                <Card.Text className="text-muted flex-grow-1">
                    {description}
                </Card.Text>
                <Button variant={buttonVariant} onClick={onClick} className="mt-auto">
                    {buttonText}
                </Button>
            </Card.Body>
        </Card>
    );
};

export default SettingsCard;
