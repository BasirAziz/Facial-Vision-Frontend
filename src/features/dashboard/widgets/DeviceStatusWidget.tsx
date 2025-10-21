
import { FaHdd } from 'react-icons/fa';
import DashboardWidget from './DashboardWidget';

const DeviceStatusWidget = () => {
  // Replace with actual data fetching
  const onlineDevices = 8;
  const offlineDevices = 2;

  return (
    <DashboardWidget title="Device Status">
      <div className="flex items-center">
        <FaHdd className="w-10 h-10 text-green-500" />
        <div className="ml-4">
          <div className="text-xl font-bold">{onlineDevices} Online</div>
          <div className="text-md text-gray-500">{offlineDevices} Offline</div>
        </div>
      </div>
    </DashboardWidget>
  );
};

export default DeviceStatusWidget;
