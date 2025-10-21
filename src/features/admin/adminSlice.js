import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import adminService from '../../services/adminService';

const initialState = {
    users: [],
    auditLogs: [],
    isLoading: false,
};

export const fetchAppUsers = createAsyncThunk('admin/fetchUsers', async (_, thunkAPI) => {
    return await adminService.getAppUsers();
});

export const fetchAuditLogs = createAsyncThunk('admin/fetchLogs', async (_, thunkAPI) => {
    return await adminService.getAuditLogs();
});

// NEW: Thunk for linking user to employee
export const linkEmployeeToUser = createAsyncThunk('admin/linkEmployee', async ({ userId, employeeId }, thunkAPI) => {
    try {
        await adminService.linkUserToEmployee(userId, employeeId);
        // After linking, re-fetch the user list to show the updated data
        thunkAPI.dispatch(fetchAppUsers()); 
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to link employee.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAppUsers.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAppUsers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.users = action.payload;
            })
            .addCase(fetchAuditLogs.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAuditLogs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.auditLogs = action.payload;
            });
    },
});

export default adminSlice.reducer;