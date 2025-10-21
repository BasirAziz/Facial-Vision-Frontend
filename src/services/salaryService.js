let salaries = [
    { id: 'sal1', employeeId: 'EMP001', name: 'John Doe', baseSalary: 5000, bonus: 500, deductions: 200 },
    { id: 'sal2', employeeId: 'EMP002', name: 'Jane Smith', baseSalary: 4500, bonus: 300, deductions: 150 },
    { id: 'sal3', employeeId: 'EMP003', name: 'Peter Jones', baseSalary: 5200, bonus: 0, deductions: 210 },
    { id: 'sal4', employeeId: 'EMP004', name: 'Mary Williams', baseSalary: 4800, bonus: 400, deductions: 180 },
];

const getSalaries = async () => {
    console.log("MOCK SERVICE: Fetching salaries...");
    await new Promise(res => setTimeout(res, 500));
    return [...salaries];
};

const processPayroll = async () => {
    console.log("MOCK SERVICE: Processing payroll...");
    await new Promise(res => setTimeout(res, 2000)); // Simulate long process
    return { success: true, message: 'Payroll for the current period processed successfully.' };
};

const salaryService = {
    getSalaries,
    processPayroll,
};

export default salaryService;
