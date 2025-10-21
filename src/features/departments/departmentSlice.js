import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import departmentService from '../../services/departmentService';

const initialState = {
    items: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchDepartments = createAsyncThunk('departments/fetchAll', async (_, thunkAPI) => {
    try {
        return await departmentService.getDepartments();
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to fetch departments.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const departmentSlice = createSlice({
    name: 'department',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDepartments.pending, (state) => {
                state.isLoading = true;
            })
            // FINAL FIX: Add the missing 'fulfilled' case to save the fetched data.
            .addCase(fetchDepartments.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(fetchDepartments.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = departmentSlice.actions;
export default departmentSlice.reducer;

