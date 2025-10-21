
import { FaUsers } from 'react-icons/fa';
import DashboardWidget from './DashboardWidget';

const TotalUsersWidget = () => {
  // Replace with actual data fetching
  const userCount = 125;

  return (
    <DashboardWidget title="Total Users">
      <div className="flex items-center">
        <FaUsers className="w-10 h-10 text-blue-500" />
        <div className="ml-4">
          <div className="text-3xl font-bold">{userCount}</div>
        </div>
      </div>
    </DashboardWidget>
  );
};

export default TotalUsersWidget;
