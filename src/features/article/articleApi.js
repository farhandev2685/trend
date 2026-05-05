import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { encodeJWT } from '../../services/jwtService';

export const articleApi = createApi({
  reducerPath: 'articleApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getArticle: builder.query({
      query: (slug) => {
        const payload = {
          client: "1740025035189",
          domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
          post_slug: slug,
          exp: Math.floor(Date.now() / 1000) + 3600
        };
        const jwt = encodeJWT(payload);
        
        return {
          url: 'post_details.php',
          method: 'POST',
          body: payload,
          headers: {
            'Authorization': `Bearer ${jwt}`,
          }
        };
      },
      transformResponse: (response) => {
        if (response && response.status && response.status.status === "1" && response.data && response.data.length > 0) {
          return response.data[0];
        }
        return null;
      },
    }),
  }),
});

export const {
  useGetArticleQuery,
} = articleApi;
