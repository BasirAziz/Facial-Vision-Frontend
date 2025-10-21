
import DashboardWidget from './DashboardWidget';

const logs = [
  { time: '10:30:15', user: 'Alice', event: 'Entry Granted' },
  { time: '10:30:22', user: 'Bob', event: 'Entry Denied' },
  { time: '10:31:05', user: 'Charlie', event: 'Entry Granted' },
  { time: '10:31:18', user: 'David', event: 'Entry Granted' },
];

const RealTimeLogsFeed = () => {
  return (
    <DashboardWidget title="Real-Time Logs">
      <ul className="space-y-2">
        {logs.map((log, index) => (
          <li key={index} className="flex justify-between text-sm">
            <span>{log.time}</span>
            <span>{log.user}</span>
            <span className={log.event === 'Entry Granted' ? 'text-green-500' : 'text-red-500'}>
              {log.event}
            </span>
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
};

export default RealTimeLogsFeed;
