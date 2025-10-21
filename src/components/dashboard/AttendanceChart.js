import React from 'react';
import { Card } from 'react-bootstrap';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

// Register all necessary components for the chart to render correctly
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const AttendanceChart = ({ data }) => {
    // Handle cases where data might not be available yet to prevent crashes
    if (!data || data.length === 0) {
        return (
            <Card className="h-100 shadow-sm border-0">
                <Card.Body className="d-flex align-items-center justify-content-center">
                    <p className="text-muted">No attendance data for the last 7 days.</p>
                </Card.Body>
            </Card>
        );
    }

    const chartData = {
        // Use the 'name' property (day of the week) from the backend for labels
        labels: data.map(d => d.name),
        datasets: [
            {
                label: 'Present',
                // Use the 'present' property from the new backend DTO
                data: data.map(d => d.present),
                borderColor: 'rgb(54, 162, 235)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true,
                tension: 0.4
            },
            {
                label: 'Absent',
                // Add the new dataset for 'absent'
                data: data.map(d => d.absent),
                borderColor: 'rgb(255, 99, 132)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                fill: true,
                tension: 0.4
            }
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Last 7 Days Attendance Trend',
                font: {
                    size: 16
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                // Ensure the y-axis only shows whole numbers, as we are counting people
                ticks: {
                    stepSize: 1
                }
            }
        }
    };

    return (
        <Card className="h-100 shadow-sm border-0">
            <Card.Body style={{ height: '400px' }}>
                <Line options={options} data={chartData} />
            </Card.Body>
        </Card>
    );
};

export default AttendanceChart;

