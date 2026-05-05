import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { encodeJWT } from '../../services/jwtService';
import { API_BASE_URL } from '../../services/apiConfig';

const defaultPayload = {
  client: "1740025035189",
  domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY="
};

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL + '/',
    prepareHeaders: (headers, { getState }) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => {
        const payload = {
          ...defaultPayload,
          exp: Math.floor(Date.now() / 1000) + 3600
        };
        const jwt = encodeJWT(payload);
        
        return {
          url: 'categories.php',
          method: 'POST',
          body: payload,
          headers: {
            'Authorization': `Bearer ${jwt}`,
          }
        };
      },
      transformResponse: (response) => {
        // Limit to 8 categories like PHP version
        if (response && response.data && Array.isArray(response.data)) {
          return response.data.slice(0, 8);
        }
        return [];
      },
    }),
  }),
});

export const {
  useGetCategoriesQuery,
} = categoriesApi;
