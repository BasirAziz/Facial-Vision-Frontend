import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import personnelReducer from '../features/personnel/personnelSlice';
import deviceReducer from '../features/devices/deviceSlice';
import accessControlReducer from '../features/access-control/accessControlSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import settingsReducer from '../features/settings/settingsSlice';
import adminReducer from '../features/admin/adminSlice';
import shiftsReducer from '../features/shifts/shiftsSlice';
import visitorReducer from '../features/visitors/visitorSlice';
import reportsReducer from '../features/reports/reportsSlice';
import salaryReducer from '../features/salary/salarySlice';
import userReducer from '../features/user/userSlice';
import departmentReducer from '../features/departments/departmentSlice'; 
import dashboardReducer from '../features/dashboard/dashboardSlice'; 

export const store = configureStore({
  reducer: {
    auth: authReducer,
    personnel: personnelReducer,
    devices: deviceReducer,
    accessControl: accessControlReducer,
    attendance: attendanceReducer,
    settings: settingsReducer,
    admin: adminReducer,
    shifts: shiftsReducer,
    visitors: visitorReducer,
    reports: reportsReducer,
    salary: salaryReducer,
    user: userReducer, 
    // FINAL FIX: Changed 'departments' to 'department' to match components
    department: departmentReducer,
    dashboard: dashboardReducer,
  },
});

