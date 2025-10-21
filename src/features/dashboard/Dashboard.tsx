
import TotalUsersWidget from './widgets/TotalUsersWidget';
import DeviceStatusWidget from './widgets/DeviceStatusWidget';
import TodaysAttendanceWidget from './widgets/TodaysAttendanceWidget';
import AttendanceTrendChart from './widgets/AttendanceTrendChart';
import DeviceHealthPieChart from './widgets/DeviceHealthPieChart';
import RealTimeLogsFeed from './widgets/RealTimeLogsFeed';
import AlertsWidget from './widgets/AlertsWidget';
import QuickLinksWidget from './widgets/QuickLinksWidget';

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <TotalUsersWidget />
        <DeviceStatusWidget />
        <TodaysAttendanceWidget />
        <QuickLinksWidget />
        <AttendanceTrendChart />
        <DeviceHealthPieChart />
        <RealTimeLogsFeed />
        <AlertsWidget />
      </div>
    </div>
  );
};

export default Dashboard;
