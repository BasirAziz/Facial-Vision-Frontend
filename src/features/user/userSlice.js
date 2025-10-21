import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import userService from '../../services/userService';

const initialState = {
    myAttendance: [],
    myShifts: [],
    isLoading: false,
};

export const fetchMyAttendance = createAsyncThunk('user/fetchMyAttendance', async (_, thunkAPI) => {
    return await userService.getMyAttendance();
});

export const fetchMyShifts = createAsyncThunk('user/fetchMyShifts', async (_, thunkAPI) => {
    return await userService.getMyShifts();
});

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // My Attendance
            .addCase(fetchMyAttendance.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchMyAttendance.fulfilled, (state, action) => {
                state.isLoading = false;
                state.myAttendance = action.payload;
            })
            // My Shifts
            .addCase(fetchMyShifts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchMyShifts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.myShifts = action.payload;
            });
    },
});

export default userSlice.reducer;