import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import salaryService from '../../services/salaryService';

const initialState = {
    salaries: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchSalaries = createAsyncThunk('salary/fetchAll', async (_, thunkAPI) => {
    try {
        return await salaryService.getSalaries();
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to fetch salaries.');
    }
});

export const runPayroll = createAsyncThunk('salary/runPayroll', async (_, thunkAPI) => {
    try {
        const result = await salaryService.processPayroll();
        alert(result.message); // Simple feedback for mock
        return result;
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to process payroll.');
    }
});

export const salarySlice = createSlice({
    name: 'salary',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSalaries.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchSalaries.fulfilled, (state, action) => {
                state.isLoading = false;
                state.salaries = action.payload;
            })
            .addCase(fetchSalaries.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(runPayroll.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(runPayroll.fulfilled, (state) => {
                state.isLoading = false;
            });
    },
});

export const { reset } = salarySlice.actions;
export default salarySlice.reducer;