import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { encodeJWT } from '../../services/jwtService';

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://blogist.mediagist.net/api/v2/',
    prepareHeaders: (headers) => {
      const jwt = encodeJWT({
        client: import.meta.env.VITE_CLIENT_ID || "1740025035189",
        domain_uid: import.meta.env.VITE_DOMAIN_UID || "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
        exp: Math.floor(Date.now() / 1000) + 3600
      });
      headers.set('Authorization', `Bearer ${jwt}`);
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getHomeFeed: builder.query({
      query: () => ({
        url: 'home_feed.php',
        method: 'POST',
        body: {
          client: import.meta.env.VITE_CLIENT_ID || "1740025035189",
          domain_uid: import.meta.env.VITE_DOMAIN_UID || "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
          page_number: "1",
          limit: "25"
        }
      }),
    }),
    getPost: builder.query({
      query: (slug) => ({
        url: 'post_details.php',
        method: 'POST',
        body: { post_slug: slug }
      }),
    }),
  }),
});

export const {
  useGetHomeFeedQuery,
  useGetPostQuery,
} = postsApi;
