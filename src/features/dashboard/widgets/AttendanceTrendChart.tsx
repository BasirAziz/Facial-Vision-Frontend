
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardWidget from './DashboardWidget';

const data = [
  { name: 'Mon', present: 110, absent: 15 },
  { name: 'Tue', present: 115, absent: 10 },
  { name: 'Wed', present: 120, absent: 5 },
  { name: 'Thu', present: 118, absent: 7 },
  { name: 'Fri', present: 112, absent: 13 },
  { name: 'Sat', present: 90, absent: 35 },
  { name: 'Sun', present: 85, absent: 40 },
];

const AttendanceTrendChart = () => {
  return (
    <DashboardWidget title="Attendance Trend (Last 7 Days)" className="col-span-1 md:col-span-2">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="present" fill="#8884d8" />
          <Bar dataKey="absent" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </DashboardWidget>
  );
};

export default AttendanceTrendChart;
