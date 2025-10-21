import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavDropdown, Badge, Button } from 'react-bootstrap';
import { Bell, AlertCircle, FileText } from 'lucide-react';
import { fetchNotifications, markNotificationsAsRead } from '../../features/notifications/notificationSlice';
import { formatDistanceToNow } from 'date-fns';

const NotificationIcon = () => {
    const dispatch = useDispatch();
    
    // Provide a default state to prevent crashing on initial render
    const { items: notifications, unreadCount } = useSelector(
        (state) => state.notifications || { items: [], unreadCount: 0 }
    );

    useEffect(() => {
        // Fetch notifications when the component mounts and then poll every 30 seconds
        dispatch(fetchNotifications());
        const interval = setInterval(() => {
            dispatch(fetchNotifications());
        }, 30000); // 30 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, [dispatch]);

    const handleMarkAllAsRead = () => {
        if (unreadCount > 0) {
            dispatch(markNotificationsAsRead());
        }
    };

    const getIconForType = (type) => {
        switch (type) {
            case 'DeviceAlert':
                return <AlertCircle className="me-2 text-danger" />;
            case 'Report':
                return <FileText className="me-2 text-primary" />;
            default:
                return <Bell className="me-2 text-muted" />;
        }
    };

    return (
        <NavDropdown
            title={
                <>
                    <Bell />
                    {unreadCount > 0 && (
                        <Badge pill bg="danger" className="position-absolute top-0 start-50 translate-middle-y">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </Badge>
                    )}
                </>
            }
            id="notification-dropdown"
            align="end"
            className="notification-icon-wrapper"
        >
            <div className="d-flex justify-content-between align-items-center px-3 py-2">
                <h6 className="mb-0">Notifications</h6>
                {unreadCount > 0 && (
                    <Button variant="link" size="sm" onClick={handleMarkAllAsRead}>
                        Mark all as read
                    </Button>
                )}
            </div>
            <NavDropdown.Divider />

            <div className="notification-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {notifications && notifications.length > 0 ? (
                    notifications.map((notif) => (
                        <NavDropdown.Item key={notif.id} className={!notif.isRead ? 'fw-bold bg-light' : ''}>
                            <div className="d-flex align-items-start">
                                {getIconForType(notif.type)}
                                <div className="flex-grow-1">
                                    <p className="mb-0 small">{notif.message}</p>
                                    <small className="text-muted">
                                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                                    </small>
                                </div>
                            </div>
                        </NavDropdown.Item>
                    ))
                ) : (
                    <div className="text-center text-muted p-3">No new notifications</div>
                )}
            </div>
        </NavDropdown>
    );
};

export default NotificationIcon;

