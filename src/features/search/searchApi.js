import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { encodeJWT } from '../../services/jwtService';
import { API_BASE_URL } from '../../services/apiConfig';

export const searchApi = createApi({
  reducerPath: 'searchApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL + '/',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    searchPosts: builder.query({
      query: ({ searchType, searchValue, keyword, page = 1, limit = 10 }) => {
        // Use searchValue if provided, otherwise fall back to keyword
        const searchKeyword = searchValue || keyword;
        
        const payload = {
          client: "1740025035189",
          domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
          search_type: searchType,
          keyword: searchKeyword,
          page_number: String(page),
          limit: String(limit),
          exp: Math.floor(Date.now() / 1000) + 3600
        };
        const jwt = encodeJWT(payload);
        
        return {
          url: 'search.php',
          method: 'POST',
          body: payload,
          headers: {
            'Authorization': `Bearer ${jwt}`,
          }
        };
      },
    }),
  }),
});

export const {
  useSearchPostsQuery,
} = searchApi;
