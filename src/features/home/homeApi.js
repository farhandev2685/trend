import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { encodeJWT } from '../../services/jwtService';
import { API_BASE_URL } from '../../services/apiConfig';

const defaultPayload = {
  client: "1740025035189",
  domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY="
};

export const homeApi = createApi({
  reducerPath: 'homeApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL + '/',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getHomeFeed: builder.query({
      query: () => {
        const payload = {
          ...defaultPayload,
          page_number: "1",
          limit: "25",
          exp: Math.floor(Date.now() / 1000) + 3600
        };
        const jwt = encodeJWT(payload);
        
        return {
          url: 'home_feed.php',
          method: 'POST',
          body: payload,
          headers: {
            'Authorization': `Bearer ${jwt}`,
          }
        };
      },
      transformResponse: (response) => {
        if (response && response.recent_post && Array.isArray(response.recent_post)) {
          const recentPosts = response.recent_post;
          return {
            mainPost: recentPosts[0] || null,
            carouselPosts: recentPosts.slice(1)
          };
        }
        return {
          mainPost: null,
          carouselPosts: []
        };
      },
    }),
  }),
});

export const {
  useGetHomeFeedQuery,
} = homeApi;
