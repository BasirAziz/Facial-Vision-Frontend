import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import notificationService from '../../services/notificationService';
import { toast } from 'react-toastify';

const initialState = {
    items: [],
    unreadCount: 0,
    isLoading: false,
    isError: false,
    message: '',
};

export const fetchNotifications = createAsyncThunk('notifications/fetchAll', async (_, thunkAPI) => {
    try {
        return await notificationService.getNotifications();
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to fetch notifications.';
        return thunkAPI.rejectWithValue(message);
    }
});

export const markNotificationsAsRead = createAsyncThunk('notifications/markAllAsRead', async (_, thunkAPI) => {
    try {
        await notificationService.markAllNotificationsAsRead();
        return; 
    } catch (error) {
        const message = error.response?.data?.message || error.message || 'Failed to mark all notifications as read.';
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});


export const notificationSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        reset: (state) => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotifications.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchNotifications.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
                state.unreadCount = action.payload.filter(n => !n.isRead).length;
            })
            .addCase(fetchNotifications.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(markNotificationsAsRead.fulfilled, (state) => {
                state.items.forEach(item => item.isRead = true);
                state.unreadCount = 0;
            });
    },
});

export const { reset } = notificationSlice.actions;
export default notificationSlice.reducer;

