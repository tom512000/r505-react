import React from "react";
import { Snackbar, Alert, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
  hideNotification,
  removeNotification,
} from "../store/slices/notifications";

function Toast() {
  const dispatch = useDispatch();
  const notification = useSelector((state) =>
    state.notifications.notifications.find((n) => n.displayed),
  );

  if (!notification) {
    return null;
  }

  const handleClose = () => {
    dispatch(hideNotification({ id: notification.id }));
  };

  const handleRemove = () => {
    dispatch(removeNotification({ id: notification.id }));
  };

  return (
    <Snackbar
      open
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={handleClose}
        severity={notification.type}
        action={
          <IconButton
            aria-label="close"
            color="inherit"
            size="small"
            onClick={handleRemove}
          >
            <CloseIcon fontSize="inherit" />
          </IconButton>
        }
      >
        {notification.content}
      </Alert>
    </Snackbar>
  );
}

export default Toast;
