import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import accessControlService from '../../services/accessControlService';

const initialState = {
    timeGroups: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchTimeGroups = createAsyncThunk('accessControl/fetchTimeGroups', async (_, thunkAPI) => {
    try {
        return await accessControlService.getTimeGroups();
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to fetch time groups.');
    }
});

export const createTimeGroup = createAsyncThunk('accessControl/createTimeGroup', async (timeGroupData, thunkAPI) => {
    try {
        return await accessControlService.addTimeGroup(timeGroupData);
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to create time group.');
    }
});

export const accessControlSlice = createSlice({
    name: 'accessControl',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTimeGroups.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchTimeGroups.fulfilled, (state, action) => {
                state.isLoading = false;
                state.timeGroups = action.payload;
            })
            .addCase(fetchTimeGroups.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createTimeGroup.fulfilled, (state, action) => {
                state.timeGroups.push(action.payload);
            });
    },
});

export const { reset } = accessControlSlice.actions;
export default accessControlSlice.reducer;