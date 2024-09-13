import { configureStore } from "@reduxjs/toolkit";
import notificationsReducer from "./slices/notifications";

const store = configureStore({
  reducer: {
    notifications: notificationsReducer,
  },
});

export default store;
