
import { Link } from 'react-router-dom';
import { FaPlus, FaUserPlus, FaDoorOpen } from 'react-icons/fa';
import DashboardWidget from './DashboardWidget';

const QuickLinksWidget = () => {
  return (
    <DashboardWidget title="Quick Links">
      <div className="grid grid-cols-2 gap-4">
        <Link to="/users/new" className="flex items-center p-2 space-x-2 text-blue-600 hover:bg-gray-100 rounded-md">
          <FaUserPlus />
          <span>Add User</span>
        </Link>
        <Link to="/devices/new" className="flex items-center p-2 space-x-2 text-blue-600 hover:bg-gray-100 rounded-md">
          <FaPlus />
          <span>Add Device</span>
        </Link>
        <button className="flex items-center p-2 space-x-2 text-blue-600 hover:bg-gray-100 rounded-md">
          <FaDoorOpen />
          <span>Manual Control</span>
        </button>
      </div>
    </DashboardWidget>
  );
};

export default QuickLinksWidget;
