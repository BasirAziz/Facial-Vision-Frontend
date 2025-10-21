import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Spinner, Alert, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { Download, Plus } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import AttendanceLogTable from '../components/attendance/AttendanceLogTable';
import AddManualLogModal from '../components/attendance/AddManualLogModal'; // <-- IMPORT
import { fetchAttendanceLogs, createManualLog } from '../features/attendance/attendanceSlice';

const AttendanceLogPage = () => {
    const dispatch = useDispatch();
    const { logs, isLoading, isError, message } = useSelector((state) => state.attendance);
    const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);
    const [modalShow, setModalShow] = useState(false); // <-- State for modal visibility

    useEffect(() => {
        dispatch(fetchAttendanceLogs({ date: filterDate }));
    }, [dispatch, filterDate]);

    const handleFilter = () => {
        dispatch(fetchAttendanceLogs({ date: filterDate }));
    };

    // Handler for saving the manual log
    const handleSaveManualLog = (logData) => {
        dispatch(createManualLog(logData))
            .unwrap()
            .catch(err => alert(err.message || "Failed to add log."));
    };

    const handleExport = () => {
        if (!logs || logs.length === 0) {
            alert("No data to export.");
            return;
        }
        const headers = ['Employee Name', 'Timestamp', 'Punch Type', 'Device Name', 'Verification Method'];
        const csvRows = [headers.join(',')];
        for (const log of logs) {
            const values = [
                `"${log.employeeName || `ID: ${log.employeeId}`}"`,
                `"${new Date(log.timestamp).toLocaleString()}"`,
                `"${log.punchType}"`,
                `"${log.deviceName || `ID: ${log.deviceId}`}"`,
                `"${log.verificationMethod}"`
            ];
            csvRows.push(values.join(','));
        }
        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `attendance_logs_${filterDate}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <Container fluid>
                <PageHeader title="Attendance Logs" subtitle="View and export daily attendance records" />
                
                <Card className="mb-4 shadow-sm">
                    <Card.Body>
                        <Row className="align-items-end">
                            <Col md={4}>
                                <Form.Group controlId="filterDate">
                                    <Form.Label>Date</Form.Label>
                                    <Form.Control 
                                        type="date" 
                                        value={filterDate} 
                                        onChange={(e) => setFilterDate(e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                            <Col className="d-flex align-items-center pt-4">
                                <Button onClick={handleFilter} disabled={isLoading} className="me-2">
                                    Filter
                                </Button>
                                <Button variant="success" onClick={handleExport} disabled={logs.length === 0} className="me-2">
                                    <Download size={16} className="me-1" />
                                    Export to CSV
                                </Button>
                                {/* --- NEW BUTTON --- */}
                                <Button variant="info" onClick={() => setModalShow(true)}>
                                    <Plus size={16} className="me-1" />
                                    Add Manual Punch
                                </Button>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>

                {isLoading && !logs.length ? (
                    <div className="text-center"><Spinner animation="border" /></div>
                ) : isError ? (
                    <Alert variant="danger">{message}</Alert>
                ) : (
                    <AttendanceLogTable logs={logs} />
                )}
            </Container>

            {/* --- NEW MODAL COMPONENT --- */}
            <AddManualLogModal 
                show={modalShow}
                onHide={() => setModalShow(false)}
                onSave={handleSaveManualLog}
            />
        </>
    );
};

export default AttendanceLogPage;