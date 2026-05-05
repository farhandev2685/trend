# TrendBrewers API Documentation

This document provides comprehensive information about all APIs used in the TrendBrewers React application.

## 📋 Table of Contents

1. [API Architecture Overview](#api-architecture-overview)
2. [Authentication System](#authentication-system)
3. [API Endpoints](#api-endpoints)
   - [Home Feed API](#home-feed-api)
   - [Search API](#search-api)
   - [Article API](#article-api)
   - [Categories API](#categories-api)
4. [Error Handling](#error-handling)
5. [Data Models](#data-models)
6. [Usage Examples](#usage-examples)
7. [Performance & Caching](#performance--caching)

---

## 🏗️ API Architecture Overview

### **Technology Stack**
- **Frontend:** React 18 with Redux Toolkit Query (RTK Query)
- **Backend:** PHP with external API integration
- **Authentication:** JWT (HMAC-SHA256)
- **External API:** `https://blogist.mediagist.net/api/v2/`

### **Architecture Pattern**
```
React App → RTK Query → JWT Service → PHP Proxy → External API
```

### **Key Components**
- **RTK Query:** Modern data fetching and caching
- **JWT Service:** HMAC-SHA256 authentication
- **PHP Proxy:** Security layer and CORS handling
- **External API:** Content management system

---

## 🔐 Authentication System

### **JWT Implementation**
The application uses HMAC-SHA256 JWT tokens for authentication with the external API.

#### **JWT Structure**
```
Header.Payload.Signature
```

#### **Header**
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

#### **Default Payload Fields**
```json
{
  "client": "1740025035189",
  "domain_uid": "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
  "exp": 1735699200
}
```

#### **Security Features**
- **HMAC-SHA256:** Cryptographic signature
- **Time-based Expiration:** 1-hour token validity
- **Base64URL Encoding:** URL-safe token format
- **Shared Secret:** Server-side signing key

### **JWT Service Implementation**
```javascript
// src/services/jwtService.js
import CryptoJS from 'crypto-js';

const SECRET = "TWFyZ2FyZXRIYW1pbHRvbiA=";

export function encodeJWT(payload) {
  const header = { alg: "HS256", typ: "JWT" };
  
  const headerEncoded = base64UrlEncode(JSON.stringify(header));
  const payloadEncoded = base64UrlEncode(JSON.stringify(payload));
  
  const signatureInput = `${headerEncoded}.${payloadEncoded}`;
  const signature = CryptoJS.HmacSHA256(signatureInput, SECRET);
  const signatureEncoded = base64UrlEncode(signature.toString(CryptoJS.enc.Latin1));
  
  return `${headerEncoded}.${payloadEncoded}.${signatureEncoded}`;
}
```

---

## 🌐 API Endpoints

### **1. Home Feed API**

#### **Endpoint Details**
- **URL:** `/api/home_feed.php`
- **Method:** `POST`
- **Purpose:** Fetch homepage content (main post + carousel posts)
- **React Hook:** `useGetHomeFeedQuery`

#### **Request Payload**
```json
{
  "client": "1740025035189",
  "domain_uid": "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
  "page_number": "1",
  "limit": "25",
  "exp": 1735699200
}
```

#### **Response Structure**
```json
{
  "status": {
    "status": "1",
    "message": "Success"
  },
  "recent_post": [
    {
      "postSlug": "example-article-slug",
      "title": "Article Title",
      "brief": "Article brief description",
      "content": "Full article content...",
      "published_datetime": "2024-01-15 10:30:00",
      "postBannerImage": "https://example.com/banner.jpg",
      "thumbnail_500_image": "https://example.com/thumb.jpg",
      "thumbnail_250_image": "https://example.com/small.jpg",
      "postTagsJson": "[\"tag1\", \"tag2\"]",
      "categoryName": "Entertainment",
      "categorySlug": "entertainment"
    }
  ]
}
```

#### **Transformed Response**
```javascript
{
  mainPost: recent_post[0] || null,
  carouselPosts: recent_post.slice(1)
}
```

#### **Usage Example**
```javascript
import { useGetHomeFeedQuery } from '../features/home/homeApi';

const HomePage = () => {
  const { data, isLoading, error } = useGetHomeFeedQuery();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading home feed</div>;
  
  return (
    <div>
      <Hero mainPost={data?.mainPost} />
      <Carousel posts={data?.carouselPosts} />
    </div>
  );
};
```

---

### **2. Search API**

#### **Endpoint Details**
- **URL:** `/api/search.php`
- **Method:** `POST`
- **Purpose:** Search posts by keyword, category, or type
- **React Hook:** `useSearchPostsQuery`

#### **Search Types**
- **keyword:** General keyword search
- **category:** Filter by category slug
- **tag:** Filter by tag

#### **Request Payload**
```json
{
  "client": "1740025035189",
  "domain_uid": "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
  "search_type": "keyword",
  "keyword": "search term",
  "page_number": "1",
  "limit": "10",
  "exp": 1735699200
}
```

#### **Response Structure**
```json
{
  "status": {
    "status": "1",
    "message": "Success"
  },
  "data": [
    {
      "postSlug": "search-result-article",
      "title": "Search Result Title",
      "brief": "Article brief...",
      "published_datetime": "2024-01-15 10:30:00",
      "thumbnail_500_image": "https://example.com/thumb.jpg",
      "postTagsJson": "[\"tag1\", \"tag2\"]",
      "categoryName": "Entertainment",
      "categorySlug": "entertainment"
    }
  ],
  "pagination": {
    "current_page": 1,
    "total_pages": 5,
    "total_results": 47
  }
}
```

#### **Usage Examples**

**Keyword Search:**
```javascript
const { data, isLoading } = useSearchPostsQuery({
  searchType: 'keyword',
  keyword: 'music',
  page: 1,
  limit: 10
});
```

**Category Filter:**
```javascript
const { data, isLoading } = useSearchPostsQuery({
  searchType: 'category',
  keyword: 'entertainment',
  page: 1,
  limit: 10
});
```

---

### **3. Article API**

#### **Endpoint Details**
- **URL:** `/api/post_details.php`
- **Method:** `POST`
- **Purpose:** Fetch individual article details
- **React Hook:** `useGetArticleQuery`

#### **Request Payload**
```json
{
  "client": "1740025035189",
  "domain_uid": "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
  "post_slug": "article-slug-here",
  "exp": 1735699200
}
```

#### **Response Structure**
```json
{
  "status": {
    "status": "1",
    "message": "Success"
  },
  "data": [
    {
      "postSlug": "article-slug-here",
      "title": "Full Article Title",
      "brief": "Article brief description",
      "content": "Full article content with HTML...",
      "published_datetime": "2024-01-15 10:30:00",
      "postBannerImage": "https://example.com/banner.jpg",
      "thumbnail_500_image": "https://example.com/thumb.jpg",
      "thumbnail_250_image": "https://example.com/small.jpg",
      "postTagsJson": "[\"tag1\", \"tag2\", \"tag3\"]",
      "categoryName": "Entertainment",
      "categorySlug": "entertainment",
      "authorName": "Author Name",
      "viewCount": 1250
    }
  ]
}
```

#### **Transformed Response**
```javascript
// Returns the first article from data array or null
response.data[0] || null
```

#### **Usage Example**
```javascript
import { useGetArticleQuery } from '../features/article/articleApi';

const ArticlePage = ({ slug }) => {
  const { data: article, isLoading, error } = useGetArticleQuery(slug);
  
  if (isLoading) return <ArticleSkeleton />;
  if (error) return <div>Article not found</div>;
  if (!article) return <div>Article not found</div>;
  
  return (
    <div>
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    </div>
  );
};
```

---

### **4. Categories API**

#### **Endpoint Details**
- **URL:** `/api/categories.php`
- **Method:** `POST`
- **Purpose:** Fetch available categories
- **React Hook:** `useGetCategoriesQuery`

#### **Request Payload**
```json
{
  "client": "1740025035189",
  "domain_uid": "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
  "exp": 1735699200
}
```

#### **Response Structure**
```json
{
  "status": {
    "status": "1",
    "message": "Success"
  },
  "data": [
    {
      "categoryName": "Entertainment",
      "categorySlug": "entertainment",
      "categoryDescription": "Entertainment news and updates",
      "postCount": 145
    },
    {
      "categoryName": "Music",
      "categorySlug": "music",
      "categoryDescription": "Music industry news",
      "postCount": 89
    }
  ]
}
```

#### **Transformed Response**
```javascript
// Limited to 8 categories like PHP version
response.data.slice(0, 8)
```

#### **Usage Example**
```javascript
import { useGetCategoriesQuery } from '../features/categories/categoriesApi';

const Header = () => {
  const { data: categories, isLoading } = useGetCategoriesQuery();
  
  return (
    <nav>
      {categories?.map(category => (
        <Link key={category.categorySlug} to={`/category/${category.categorySlug}`}>
          {category.categoryName}
        </Link>
      ))}
    </nav>
  );
};
```

---

## ⚠️ Error Handling

### **Common Error Responses**

#### **Authentication Error**
```json
{
  "status": {
    "status": "0",
    "message": "Invalid authentication"
  }
}
```

#### **Not Found Error**
```json
{
  "status": {
    "status": "0",
    "message": "No results found"
  }
}
```

#### **Server Error**
```json
{
  "status": {
    "status": "0",
    "message": "Internal server error"
  }
}
```

### **RTK Query Error Handling**
```javascript
const { data, isLoading, error } = useGetHomeFeedQuery();

if (isLoading) return <div>Loading...</div>;
if (error) {
  console.error('API Error:', error);
  return <div>Error: {error.message}</div>;
}
```

---

## 📊 Data Models

### **Article Model**
```typescript
interface Article {
  postSlug: string;
  title: string;
  brief: string;
  content?: string;
  published_datetime: string;
  postBannerImage?: string;
  thumbnail_500_image?: string;
  thumbnail_250_image?: string;
  postTagsJson: string; // JSON array or comma-separated
  categoryName: string;
  categorySlug: string;
  authorName?: string;
  viewCount?: number;
}
```

### **Category Model**
```typescript
interface Category {
  categoryName: string;
  categorySlug: string;
  categoryDescription?: string;
  postCount?: number;
}
```

### **API Response Model**
```typescript
interface ApiResponse<T> {
  status: {
    status: string;
    message: string;
  };
  data?: T;
  pagination?: {
    current_page: number;
    total_pages: number;
    total_results: number;
  };
}
```

---

## 💡 Usage Examples

### **Complete Component Example**
```javascript
import React from 'react';
import { useGetHomeFeedQuery, useGetCategoriesQuery } from '../features';

const HomePage = () => {
  const { data: homeData, isLoading: homeLoading } = useGetHomeFeedQuery();
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();

  if (homeLoading || categoriesLoading) {
    return <div>Loading home page...</div>;
  }

  return (
    <div>
      <Header categories={categories} />
      <Hero post={homeData?.mainPost} />
      <Carousel posts={homeData?.carouselPosts} />
    </div>
  );
};
```

### **Search Implementation**
```javascript
const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  
  const { data, isLoading, error } = useSearchPostsQuery({
    searchType: 'keyword',
    keyword: searchTerm,
    page,
    limit: 10
  });

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page
  };

  return (
    <div>
      <SearchInput onSearch={handleSearch} />
      {isLoading && <div>Searching...</div>}
      {error && <div>Search error: {error.message}</div>}
      <SearchResults results={data?.data} />
      <Pagination 
        current={page} 
        total={data?.pagination?.total_pages}
        onChange={setPage}
      />
    </div>
  );
};
```

---

## 🚀 Performance & Caching

### **RTK Query Caching**
- **Automatic Caching:** Responses cached for 60 seconds
- **Background Refetching:** Stale data revalidated in background
- **Optimistic Updates:** Not used (read-only operations)

### **Local Storage Caching**
```javascript
// Example: Home feed caching
useEffect(() => {
  if (data && !isLoading) {
    localStorage.setItem('homeFeedCache', JSON.stringify({
      data,
      timestamp: Date.now()
    }));
  }
}, [data, isLoading]);
```

### **Performance Optimizations**
- **Image Optimization:** Multiple image sizes (250px, 500px, 1200px)
- **Lazy Loading:** Components load data when needed
- **Debounced Search:** Search requests debounced
- **Pagination:** Limit results per request

### **Cache Invalidation**
- **Time-based:** 1-hour cache expiration
- **Manual:** Cache cleared on user actions
- **Selective:** Different cache keys for different queries

---

## 🔧 Development Guidelines

### **Adding New API Endpoints**
1. Create new API slice in `src/features/[feature]/[feature]Api.js`
2. Define JWT payload structure
3. Implement transformResponse if needed
4. Export hooks for component usage
5. Add error handling and loading states

### **JWT Security Best Practices**
- Never expose secret key in frontend code
- Use time-based expiration
- Validate responses on backend
- Implement proper error handling

### **Error Handling Patterns**
```javascript
const { data, isLoading, error } = useApiQuery();

if (isLoading) return <LoadingSkeleton />;
if (error) return <ErrorBoundary error={error} />;
if (!data) return <EmptyState />;
return <Component data={data} />;
```

---

## 📚 Additional Resources

- [Redux Toolkit Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)
- [JWT Specification](https://tools.ietf.org/html/rfc7519)
- [HMAC-SHA256 Security](https://tools.ietf.org/html/rfc2104)
- [React Best Practices](https://reactjs.org/docs/thinking-in-react.html)

---

## 🔄 API Version History

### **v1.0.0** (Current)
- Initial API implementation
- JWT authentication
- Four core endpoints
- RTK Query integration

### **Future Enhancements**
- Real-time updates with WebSocket
- Offline support with Service Workers
- Advanced search filters
- User authentication system

---

*This documentation is maintained alongside the codebase. Please update it when making API changes.*
