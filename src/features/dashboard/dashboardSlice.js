import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// Use a namespace import to correctly handle the named exports from the service
import * as dashboardService from '../../services/dashboardService';

const initialState = {
    stats: null,
    attendanceTrend: [],
    deviceHealth: [],
    adminOverview: null, // MODIFICATION: Add state for admin overview data
    isLoading: true,
    isError: false,
    message: '',
};

// A single async thunk to fetch all dashboard data in parallel for efficiency
export const fetchDashboardData = createAsyncThunk('dashboard/fetchAll', async (_, thunkAPI) => {
    try {
        // MODIFICATION: Fetch admin overview data along with the other stats
        const [stats, trend, health, overview] = await Promise.all([
            dashboardService.getDashboardStats(),
            dashboardService.getAttendanceTrend(),
            dashboardService.getDeviceHealth(),
            dashboardService.getAdminOverview() 
        ]);
        return { stats, trend, health, overview };
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to fetch dashboard data.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDashboardData.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchDashboardData.fulfilled, (state, action) => {
                state.isLoading = false;
                state.stats = action.payload.stats;
                state.attendanceTrend = action.payload.trend;
                state.deviceHealth = action.payload.health;
                state.adminOverview = action.payload.overview; // MODIFICATION: Save the overview data
            })
            .addCase(fetchDashboardData.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = dashboardSlice.actions;
export default dashboardSlice.reducer;

