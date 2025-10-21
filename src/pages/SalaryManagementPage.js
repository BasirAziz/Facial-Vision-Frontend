import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Button, Spinner, Alert } from 'react-bootstrap';
import { DollarSign } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import SalaryList from '../components/salary/SalaryList';
import { fetchSalaries, runPayroll } from '../features/salary/salarySlice';

const SalaryManagementPage = () => {
    const dispatch = useDispatch();
    const { salaries, isLoading, isError, message } = useSelector((state) => state.salary);

    useEffect(() => {
        dispatch(fetchSalaries());
    }, [dispatch]);

    const handleProcessPayroll = () => {
        if (window.confirm('Are you sure you want to process payroll for the current period? This action cannot be undone.')) {
            dispatch(runPayroll());
        }
    };

    return (
        <Container fluid>
            <PageHeader title="Salary Management" subtitle="View employee salaries and process payroll" />
            
            <div className="mb-3 d-flex justify-content-end">
                <Button variant="success" onClick={handleProcessPayroll} disabled={isLoading}>
                    <DollarSign size={18} className="me-2" />
                    {isLoading ? 'Processing...' : 'Process Payroll'}
                </Button>
            </div>

            {isLoading && !salaries.length ? (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            ) : isError ? (
                <Alert variant="danger">{message}</Alert>
            ) : (
                <SalaryList salaries={salaries} />
            )}
        </Container>
    );
};

export default SalaryManagementPage;