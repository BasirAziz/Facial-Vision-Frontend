import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import personnelService from '../../services/personnelService';
import { toast } from 'react-toastify';

const initialState = {
    items: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

export const fetchPersonnel = createAsyncThunk('personnel/fetchAll', async (_, thunkAPI) => {
    try {
        return await personnelService.getPersonnel();
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to fetch personnel.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const createPersonnel = createAsyncThunk('personnel/create', async (personnelData, thunkAPI) => {
    try {
        const response = await personnelService.addPersonnel(personnelData);
        toast.success("New personnel added successfully!");
        return response;
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to create personnel.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const editPersonnel = createAsyncThunk('personnel/edit', async ({ id, personData }, thunkAPI) => {
    try {
        await personnelService.editPersonnel(id, personData);
        toast.success("Personnel details updated successfully!");
        // We need to fetch the full updated list to get the correct department name
        const updatedPersonnel = await personnelService.getPersonnel();
        return updatedPersonnel;
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to update personnel.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const removePersonnel = createAsyncThunk('personnel/delete', async (id, thunkAPI) => {
    try {
        await personnelService.deletePersonnel(id);
        toast.success("Personnel deleted successfully.");
        return id;
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to delete personnel.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const updateDeviceAccess = createAsyncThunk(
    'personnel/updateDeviceAccess',
    async ({ employeeId, deviceIds }, thunkAPI) => {
        try {
            await personnelService.updateEmployeeDeviceAccess(employeeId, deviceIds);
            toast.success("Device access permissions updated successfully!");
            return { employeeId, deviceIds };
        } catch (error) {
            const message = (error.response?.data?.message) || error.message || 'Failed to update device access.';
            toast.error(message);
            return thunkAPI.rejectWithValue(message);
        }
    }
);


export const personnelSlice = createSlice({
    name: 'personnel',
    initialState,
    reducers: {
        reset: (state) => initialState,
        clearStatus: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPersonnel.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchPersonnel.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items = action.payload;
            })
            .addCase(fetchPersonnel.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(createPersonnel.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createPersonnel.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items.push(action.payload);
            })
            .addCase(createPersonnel.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // FINAL FIX: Replace the entire list with the updated version from the server
            .addCase(editPersonnel.fulfilled, (state, action) => {
                state.items = action.payload;
            })
            .addCase(removePersonnel.fulfilled, (state, action) => {
                state.items = state.items.filter(item => item.id !== action.payload);
            });
    },
});

export const { reset, clearStatus } = personnelSlice.actions;
export default personnelSlice.reducer;

