
import { FaClipboardCheck } from 'react-icons/fa';
import DashboardWidget from './DashboardWidget';

const TodaysAttendanceWidget = () => {
  // Replace with actual data fetching
  const presentCount = 110;
  const absentCount = 15;

  return (
    <DashboardWidget title="Today's Attendance">
      <div className="flex items-center">
        <FaClipboardCheck className="w-10 h-10 text-indigo-500" />
        <div className="ml-4">
          <div className="text-xl font-bold">{presentCount} Present</div>
          <div className="text-md text-gray-500">{absentCount} Absent</div>
        </div>
      </div>
    </DashboardWidget>
  );
};

export default TodaysAttendanceWidget;
