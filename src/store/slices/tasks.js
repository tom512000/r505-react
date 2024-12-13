import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://iut-rcc-infoapi.univ-reims.fr/tasks/api",
  }),
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => "/me",
    }),
    authenticate: builder.mutation({
      query: ({ login, password }) => ({
        url: "/auth",
        method: "POST",
        body: { login, password },
      }),
      endpoints: () => ({
        getUser: builder.query({
          async queryFn() {
            const user = await fetch("/me");
            return user.data ? { data: user.data } : { error: user.error };
          },
        }),
      }),
    }),
  }),
});

export const {
  useGetCurrentUserQuery: useGetCurrentUser,
  useAuthenticateMutation,
} = tasksApi;
