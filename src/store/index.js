import { configureStore } from "@reduxjs/toolkit";
import notificationsReducer from "./slices/notifications";
import { tasksApi } from "./slices/tasks";

const store = configureStore({
  reducer: {
    notifications: notificationsReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tasksApi.middleware),
});

export default store;
