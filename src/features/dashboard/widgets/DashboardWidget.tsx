
import React from 'react';

interface DashboardWidgetProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ title, children, className }) => {
  return (
    <div className={`bg-white p-4 rounded-lg shadow-md ${className}`}>
      <h2 className="text-lg font-semibold text-gray-700 mb-2">{title}</h2>
      <div>{children}</div>
    </div>
  );
};

export default DashboardWidget;
