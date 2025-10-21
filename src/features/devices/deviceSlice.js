import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import deviceService from '../../services/deviceService';
import { toast } from 'react-toastify';

const initialState = {
    items: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

// --- Async Thunks ---

export const fetchDevices = createAsyncThunk('devices/fetchAll', async (_, thunkAPI) => {
    try {
        return await deviceService.getDevices();
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to fetch devices.';
        return thunkAPI.rejectWithValue(message);
    }
});

// MODIFICATION: Add the new createDevice async thunk
export const createDevice = createAsyncThunk('devices/create', async (deviceData, thunkAPI) => {
    try {
        return await deviceService.addDevice(deviceData);
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to create device.';
        // We don't show a toast here because the modal will display the error.
        return thunkAPI.rejectWithValue(message);
    }
});

export const editDevice = createAsyncThunk('devices/edit', async ({ id, deviceData }, thunkAPI) => {
    try {
        const updatedDevice = await deviceService.updateDevice(id, deviceData);
        toast.success(`Device "${updatedDevice.name}" updated successfully!`);
        return updatedDevice;
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to update device.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const unlockDeviceDoor = createAsyncThunk('devices/unlock', async (deviceIdCode, thunkAPI) => {
    try {
        const response = await deviceService.unlockDoor(deviceIdCode);
        toast.success(response.message || "Unlock command sent successfully!");
        return deviceIdCode;
    } catch (error) {
        const message = (error.response?.data?.message) || error.message || 'Failed to send unlock command.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});


export const deviceSlice = createSlice({
    name: 'devices',
    initialState,
    reducers: {
        reset: (state) => initialState,
        // MODIFICATION: Add the new clearDeviceStatus reducer
        clearDeviceStatus: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDevices.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchDevices.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items = action.payload;
            })
            .addCase(fetchDevices.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // MODIFICATION: Add reducer cases for createDevice
            .addCase(createDevice.pending, (state) => {
                state.isLoading = true;
                state.isError = false; // Reset error on new attempt
                state.message = '';
            })
            .addCase(createDevice.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.items.push(action.payload);
                toast.success("New device added successfully!");
            })
            .addCase(createDevice.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(editDevice.fulfilled, (state, action) => {
                const index = state.items.findIndex(d => d.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            });
    }
});

export const { reset, clearDeviceStatus } = deviceSlice.actions;
export default deviceSlice.reducer;

