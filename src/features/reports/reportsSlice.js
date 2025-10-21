import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import reportsService from '../../services/reportsService';

const initialState = {
    reportData: null,
    isLoading: false,
    isError: false,
    message: '',
};

// The thunk now accepts the request body directly.
export const generateReport = createAsyncThunk('reports/generate', async (requestBody, thunkAPI) => {
    try {
        const result = await reportsService.generateReport(requestBody);
        // The backend response is an object with a 'Data' property.
        return { type: requestBody.ReportType, data: result.data };
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to generate report.';
        return thunkAPI.rejectWithValue(message);
    }
});


export const reportsSlice = createSlice({
    name: 'reports',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(generateReport.pending, (state) => {
                state.isLoading = true;
                state.reportData = null;
                state.isError = false;
                state.message = '';
            })
            .addCase(generateReport.fulfilled, (state, action) => {
                state.isLoading = false;
                state.reportData = action.payload;
                alert(`Report '${action.payload.type}' generated successfully! Ready to download.`);
            })
            .addCase(generateReport.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = reportsSlice.actions;
export default reportsSlice.reducer;
