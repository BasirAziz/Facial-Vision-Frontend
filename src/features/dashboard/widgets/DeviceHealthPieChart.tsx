
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardWidget from './DashboardWidget';

const data = [
  { name: 'Healthy', value: 8 },
  { name: 'Warning', value: 1 },
  { name: 'Critical', value: 1 },
];

const COLORS = ['#0088FE', '#FFBB28', '#FF8042'];

const DeviceHealthPieChart = () => {
  return (
    <DashboardWidget title="Device Health">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </DashboardWidget>
  );
};

export default DeviceHealthPieChart;
