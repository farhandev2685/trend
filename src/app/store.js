import { configureStore } from '@reduxjs/toolkit';

// Import API slices
import { postsApi } from '../features/posts/postsApi';
import { categoriesApi } from '../features/categories/categoriesApi';
import { searchApi } from '../features/search/searchApi';
import { homeApi } from '../features/home/homeApi';
import { articleApi } from '../features/article/articleApi';

export const store = configureStore({
  reducer: {
    // Add API reducers
    [postsApi.reducerPath]: postsApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [searchApi.reducerPath]: searchApi.reducer,
    [homeApi.reducerPath]: homeApi.reducer,
    [articleApi.reducerPath]: articleApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      postsApi.middleware,
      categoriesApi.middleware,
      searchApi.middleware,
      homeApi.middleware,
      articleApi.middleware
    ),
});

export default store;
