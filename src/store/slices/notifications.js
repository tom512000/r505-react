import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    lastId: 0,
  },
  reducers: {
    addNotification: (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.lastId += 1;
      state.notifications.push({
        id: state.lastId,
        content: action.payload.content,
        type: action.payload.type,
        displayed: true,
      });
    },
    hideNotification: (state, action) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload.id,
      );
      if (notification) {
        notification.displayed = false;
      }
    },
    removeNotification: (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload.id,
      );
    },
    clearAllNotifications: (state) => {
      // eslint-disable-next-line no-param-reassign
      state.notifications = [];
    },
  },
});

export const {
  addNotification,
  hideNotification,
  removeNotification,
  clearAllNotifications,
} = notificationsSlice.actions;
export default notificationsSlice.reducer;
