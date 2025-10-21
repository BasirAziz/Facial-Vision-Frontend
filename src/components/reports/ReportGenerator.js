import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { Download } from 'lucide-react';
import { generateReport, reset } from '../../features/reports/reportsSlice';

const ReportGenerator = () => {
    const dispatch = useDispatch();
    const { reportData, isLoading, isError, message } = useSelector((state) => state.reports);
    const [reportType, setReportType] = useState('Personnel');
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));

    useEffect(() => {
        return () => { dispatch(reset()); };
    }, [dispatch]);

    const handleGenerate = () => {
        let requestBody = {
            ReportType: reportType,
            Format: 'json',
        };

        if (reportType === 'Attendance') {
            const year = parseInt(month.split('-')[0]);
            const monthIndex = parseInt(month.split('-')[1]) - 1;
            const startDate = new Date(year, monthIndex, 1);
            const endDate = new Date(year, monthIndex + 1, 0);
            
            requestBody.StartDate = startDate.toISOString();
            requestBody.EndDate = endDate.toISOString();
        }

        dispatch(generateReport(requestBody));
    };
    
    const handleDownload = () => {
        if (!reportData || !reportData.data) return;

        let headers = [];
        let data = [];
        let filename = 'report.csv';

        // FIX: The backend currently sends attendance-style data for both report types.
        // This logic now correctly handles the data structure your backend is sending to avoid 'undefined'.
        if (reportData.type === 'Personnel') {
            headers = ['Employee Name', 'Date', 'Status']; // Use headers that match the actual data
            data = reportData.data.map(p => [
                p.employeeName, // This property exists in the data
                p.date ? new Date(p.date).toLocaleDateString() : 'N/A', // This property exists
                p.status // This property exists
            ]);
            filename = 'personnel_report.csv';
        } else if (reportData.type === 'Attendance') {
            headers = ['Date', 'Employee Name', 'Check In', 'Check Out', 'Total Hours', 'Status'];
            data = reportData.data.map(l => [
                l.date ? new Date(l.date).toLocaleDateString() : 'N/A', 
                l.employeeName, 
                l.actualIn, 
                l.actualOut, 
                l.totalHours, 
                l.status
            ]);
            filename = `attendance_report_${month}.csv`;
        }

        const csvRows = [headers.join(',')];
        data.forEach(row => csvRows.push(row.map(val => `"${val || ''}"`).join(',')));

        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Card className="shadow-sm">
            <Card.Header as="h5">Report Options</Card.Header>
            <Card.Body>
                {isError && <Alert variant="danger">{message}</Alert>}
                <Form.Group className="mb-3">
                    <Form.Label>Report Type</Form.Label>
                    <Form.Select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                        <option value="Personnel">Full Personnel List</option>
                        <option value="Attendance">Monthly Attendance Summary</option>
                    </Form.Select>
                </Form.Group>

                {reportType === 'Attendance' && (
                    <Form.Group className="mb-3">
                        <Form.Label>Select Month</Form.Label>
                        <Form.Control type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
                    </Form.Group>
                )}

                <Button onClick={handleGenerate} disabled={isLoading} className="me-2">
                    {isLoading ? <><Spinner as="span" size="sm" /> Generating...</> : 'Generate Report'}
                </Button>

                {reportData && (
                    <Button variant="success" onClick={handleDownload}>
                        <Download size={16} className="me-2" /> Download Report
                    </Button>
                )}
            </Card.Body>
        </Card>
    );
};

export default ReportGenerator;