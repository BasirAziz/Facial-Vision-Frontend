import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Button, Spinner } from 'react-bootstrap';
import { backupDatabase } from '../../features/settings/settingsSlice';

const DatabaseBackup = ({ settings }) => {
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.settings);

    const handleBackup = () => {
        if (window.confirm('Are you sure you want to start a database backup?')) {
            dispatch(backupDatabase());
        }
    };

    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Database Management</Card.Header>
            <Card.Body>
                <Card.Text>
                    Ensure data integrity by performing regular backups.
                </Card.Text>
                <p><strong>Last Backup:</strong> {settings.lastBackup || 'N/A'}</p>
                <Button variant="success" onClick={handleBackup} disabled={isLoading}>
                    {isLoading ? <Spinner as="span" animation="border" size="sm" /> : 'Backup Database Now'}
                </Button>
            </Card.Body>
        </Card>
    );
};

export default DatabaseBackup;
