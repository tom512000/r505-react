import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Alert,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
  removeNotification,
  clearAllNotifications,
} from "../store/slices/notifications";

// eslint-disable-next-line react/prop-types
function NotificationsDrawer({ isOpen, toggleDrawer }) {
  const notifications = useSelector(
    (state) => state.notifications.notifications,
  );
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeNotification({ id }));
  };

  const handleClearAll = () => {
    dispatch(clearAllNotifications());
  };

  return (
    <Drawer anchor="right" open={isOpen} onClose={toggleDrawer}>
      <div
        style={{
          width: 300,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <List>
          {notifications.length === 0 ? (
            <ListItem>
              <ListItemText primary="No notifications" />
            </ListItem>
          ) : (
            notifications.map((notification) => (
              <ListItem key={notification.id}>
                <Alert
                  severity={notification.type}
                  style={{
                    cursor: "pointer",
                    width: "100%",
                  }}
                  onClick={() => handleRemove(notification.id)}
                >
                  {notification.content}
                </Alert>
              </ListItem>
            ))
          )}
        </List>
        {notifications.length > 0 && (
          <Button
            variant="contained"
            color="secondary"
            onClick={handleClearAll}
            style={{ marginTop: "auto" }}
          >
            CLEAR ALL
          </Button>
        )}
      </div>
    </Drawer>
  );
}

export default NotificationsDrawer;
