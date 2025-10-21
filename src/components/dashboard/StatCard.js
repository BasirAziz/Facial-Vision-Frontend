import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, icon, color }) => {
    return (
        // MODIFICATION: Added h-100 to make all cards in a row the same height
        <Card className={`shadow-sm h-100`}>
            <Card.Body>
                {/* MODIFICATION: Used flexbox for better alignment */}
                <div className="d-flex align-items-center">
                    <div className={`icon-circle bg-${color}-light text-${color} me-3`}>
                        {icon}
                    </div>
                    <div className="flex-grow-1">
                        <h6 className="text-muted mb-1">{title}</h6>
                        <h4 className="mb-0">{value}</h4>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};


// We need to add some simple utility classes to our CSS for the icon backgrounds
// Add the following to your main.scss or a relevant stylesheet:
/*
.bg-primary-light { background-color: rgba(var(--bs-primary-rgb), 0.1); }
.bg-success-light { background-color: rgba(var(--bs-success-rgb), 0.1); }
.bg-danger-light  { background-color: rgba(var(--bs-danger-rgb), 0.1); }
.text-primary { color: var(--bs-primary) !important; }
.text-success { color: var(--bs-success) !important; }
.text-danger  { color: var(--bs-danger) !important; }
*/


export default StatCard;