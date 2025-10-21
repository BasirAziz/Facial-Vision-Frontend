import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import attendanceService from '../../services/attendanceService';

const initialState = {
    logs: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchAttendanceLogs = createAsyncThunk('attendance/fetchLogs', async (filters, thunkAPI) => {
    try {
        return await attendanceService.getAttendanceLogs(filters);
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to fetch logs.';
        return thunkAPI.rejectWithValue(message);
    }
});

// NEW: Thunk for creating a manual log
export const createManualLog = createAsyncThunk('attendance/createManual', async (logData, thunkAPI) => {
    try {
        return await attendanceService.addManualLog(logData);
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to add manual log.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const attendanceSlice = createSlice({
    name: 'attendance',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAttendanceLogs.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAttendanceLogs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.logs = action.payload;
            })
            .addCase(fetchAttendanceLogs.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Add case for manual log creation
            .addCase(createManualLog.fulfilled, (state, action) => {
                // Add the new log to the beginning of the list
                state.logs.unshift(action.payload);
            });
    },
});

export const { reset } = attendanceSlice.actions;
export default attendanceSlice.reducer;