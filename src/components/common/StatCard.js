import React from 'react';
import { Card } from 'react-bootstrap';

const StatCard = ({ title, value, icon, color }) => {
  const iconContainerClass = `p-3 me-3 rounded-3 bg-light-${color}`;
  const iconClass = `text-${color}`;

  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Body className="d-flex align-items-center">
        <div className={iconContainerClass}>
          {React.cloneElement(icon, { className: iconClass })}
        </div>
        <div>
          <h5 className="text-muted mb-1">{title}</h5>
          <h2 className="fw-bold mb-0">{value}</h2>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;