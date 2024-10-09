import React, { useState } from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Badge, IconButton } from "@mui/material";
import { useSelector } from "react-redux";
import NotificationsDrawer from "./NotificationsDrawer"; // Import du Drawer

function NotificationsButton() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const counter = useSelector(
    (state) => state.notifications.notifications.length,
  );

  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
  };

  return (
    <>
      <IconButton aria-label="notifications" onClick={toggleDrawer}>
        <Badge badgeContent={counter} color="primary">
          <NotificationsIcon sx={{ color: "tertiary" }} />
        </Badge>
      </IconButton>
      <NotificationsDrawer isOpen={isDrawerOpen} toggleDrawer={toggleDrawer} />
    </>
  );
}

export default NotificationsButton;
