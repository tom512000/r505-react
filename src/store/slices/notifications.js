import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    lastId: 0,
  },
  reducers: {
    addNotification: (state, action) => {
      state.lastId += 1;
      state.notifications.push({
        id: state.lastId,
        content: action.payload.content,
        type: action.payload.type,
        displayed: true,
      });
    },
  },
});

export const { addNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;
