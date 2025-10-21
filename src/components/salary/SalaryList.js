import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { Edit } from 'lucide-react';

const SalaryList = ({ salaries }) => {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    return (
        <Table striped bordered hover responsive className="bg-white">
            <thead>
                <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Base Salary</th>
                    <th>Bonus</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {salaries.map((salary) => (
                    <tr key={salary.id}>
                        <td>{salary.employeeId}</td>
                        <td>{salary.name}</td>
                        <td>{formatCurrency(salary.baseSalary)}</td>
                        <td>{formatCurrency(salary.bonus)}</td>
                        <td>{formatCurrency(salary.deductions)}</td>
                        <td><strong>{formatCurrency(salary.baseSalary + salary.bonus - salary.deductions)}</strong></td>
                        <td>
                            <Button variant="outline-primary" size="sm">
                                <Edit size={16} />
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default SalaryList;