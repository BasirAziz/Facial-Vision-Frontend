
import DashboardWidget from './DashboardWidget';

const alerts = [
  { id: 1, message: 'Device #3 is offline.', level: 'critical' },
  { id: 2, message: 'Firmware update available for Device #5.', level: 'warning' },
  { id: 3, message: 'High number of failed access attempts.', level: 'warning' },
];

const AlertsWidget = () => {
  return (
    <DashboardWidget title="Alerts">
      <ul className="space-y-2">
        {alerts.map(alert => (
          <li key={alert.id} className={`p-2 rounded-md text-sm ${alert.level === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
            {alert.message}
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
};

export default AlertsWidget;
