import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import settingsService from '../../services/settingsService';

const initialState = {
    settings: {},
    isLoading: false,
    message: '',
};

export const fetchSettings = createAsyncThunk('settings/fetch', async (_, thunkAPI) => {
    try {
        return await settingsService.getSettings();
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to fetch settings.');
    }
});

export const saveSettings = createAsyncThunk('settings/save', async (newSettings, thunkAPI) => {
    try {
        return await settingsService.updateSettings(newSettings);
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to save settings.');
    }
});

export const backupDatabase = createAsyncThunk('settings/backup', async (_, thunkAPI) => {
    try {
        // The service returns an object like { message: "...", path: "..." }
        return await settingsService.triggerBackup();
    } catch (error) {
        return thunkAPI.rejectWithValue('Failed to backup database.');
    }
});

export const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSettings.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchSettings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.settings = action.payload;
            })
            .addCase(saveSettings.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(saveSettings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.settings = action.payload;
                alert('Settings saved successfully!');
            })
            .addCase(backupDatabase.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(backupDatabase.fulfilled, (state, action) => {
                state.isLoading = false;
                // FIX: Update the 'lastBackup' property with the message string from the payload,
                // not the entire payload object.
                state.settings.lastBackup = action.payload.message;
                alert('Database backup completed successfully!');
            });
    },
});

export default settingsSlice.reducer;