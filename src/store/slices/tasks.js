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
      async queryFn(
        { login, password },
        _queryApi,
        _extraOptions,
        fetchWithBQ,
      ) {
        const { error } = await fetchWithBQ({
          url: "/auth",
          method: "POST",
          body: { login, password },
        });

        if (error) {
          return { error };
        }

        return fetchWithBQ("/me");
      },
    }),
  }),
});

export const {
  useGetCurrentUserQuery: useGetCurrentUser,
  useAuthenticateMutation,
} = tasksApi;
