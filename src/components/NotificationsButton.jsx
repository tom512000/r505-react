import React from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Badge, IconButton } from "@mui/material";
import { useSelector } from "react-redux";

function NotificationsButton() {
  const counter = useSelector(
    (state) => state.notifications.notifications,
  ).length;

  return (
    <IconButton badgeContent={counter} aria-label="notifications">
      <Badge badgeContent={counter} color="primary">
        <NotificationsIcon sx={{ color: "tertiary" }} />
      </Badge>
    </IconButton>
  );
}

export default NotificationsButton;
