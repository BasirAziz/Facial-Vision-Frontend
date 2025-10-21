import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import visitorService from '../../services/visitorService';

const initialState = {
    visitors: [],
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchVisitors = createAsyncThunk('visitors/fetchAll', async (_, thunkAPI) => {
    try {
        return await visitorService.getVisitors();
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to fetch visitors.');
    }
});

export const createVisitor = createAsyncThunk('visitors/create', async (visitorData, thunkAPI) => {
    try {
        return await visitorService.addVisitor(visitorData);
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to create visitor.');
    }
});

export const visitorSlice = createSlice({
    name: 'visitors',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchVisitors.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchVisitors.fulfilled, (state, action) => {
                state.isLoading = false;
                state.visitors = action.payload;
            })
            .addCase(fetchVisitors.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createVisitor.fulfilled, (state, action) => {
                state.visitors.push(action.payload);
            });
    },
});

export const { reset } = visitorSlice.actions;
export default visitorSlice.reducer;