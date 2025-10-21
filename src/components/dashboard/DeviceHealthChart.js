import React from 'react';
import { Card } from 'react-bootstrap';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DeviceHealthChart = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.name),
        datasets: [
            {
                label: 'Device Status',
                data: data.map(d => d.value),
                backgroundColor: [
                    'rgba(75, 192, 192, 0.8)', // Online
                    'rgba(255, 99, 132, 0.8)', // Offline
                    'rgba(255, 206, 86, 0.8)', // Maintenance
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 206, 86, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            },
            title: {
                display: true,
                text: 'Device Health Status',
                font: {
                    size: 16
                }
            },
        },
    };

    return (
        <Card className="h-100 shadow-sm border-0">
            <Card.Body style={{ height: '400px' }}>
                <Pie data={chartData} options={options} />
            </Card.Body>
        </Card>
    );
};

export default DeviceHealthChart;