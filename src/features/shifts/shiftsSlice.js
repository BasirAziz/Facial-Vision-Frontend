import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import shiftsService from '../../services/shiftsService';
import { toast } from 'react-toastify';

const initialState = {
    items: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchShifts = createAsyncThunk('shifts/fetchAll', async (_, thunkAPI) => {
    try {
        return await shiftsService.getShifts();
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to fetch shifts.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const createShift = createAsyncThunk('shifts/create', async (shiftData, thunkAPI) => {
    try {
        const newShift = await shiftsService.addShift(shiftData);
        toast.success(`Shift "${newShift.name}" created successfully!`);
        return newShift;
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to create shift.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const shiftsSlice = createSlice({
    name: 'shifts',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchShifts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchShifts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(fetchShifts.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createShift.fulfilled, (state, action) => {
                state.items.push(action.payload);
            });
    },
});

export const { reset } = shiftsSlice.actions;
export default shiftsSlice.reducer;
