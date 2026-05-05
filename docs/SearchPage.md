# SearchPage Component Documentation

## Overview
The SearchPage provides comprehensive search functionality with real-time search results, pagination, and responsive design. It allows users to search articles by keyword and navigate through results efficiently.

## File Structure
```
src/
├── pages/
│   ├── SearchPage.jsx              # Main search page component
│   └── SearchPage.module.css       # Search page styles
└── features/
    └── search/
        └── searchApi.js               # Search API for articles
```

## Core Functionality

### 1. Search Form Management
**Purpose:** Handle user input and search submission

**Key Code:**
```jsx
// Search form state management
const [searchInput, setSearchInput] = useState(searchKeyword);
const [isSearching, setIsSearching] = useState(false);

// Handle search form submission
const handleSearch = (e) => {
  e.preventDefault();
  const trimmedKeyword = searchInput.trim();
  if (trimmedKeyword) {
    setSearchParams({ q: trimmedKeyword, page: '1' });
    setIsSearching(true);
  }
};

// Handle search input change
const handleInputChange = (e) => {
  setSearchInput(e.target.value);
};
```

**Features:**
- **Form Validation:** Trims whitespace and validates input
- **URL Integration:** Updates URL parameters on submit
- **Loading State:** Shows searching state during API calls
- **Input Persistence:** Maintains input value across navigation

### 2. URL Parameter Management
**Purpose:** Maintain search state in URL for shareable links

**Key Code:**
```jsx
// URL parameter extraction
const [searchParams, setSearchParams] = useSearchParams();
const searchKeyword = searchParams.get('q') || '';
const currentPage = parseInt(searchParams.get('page')) || 1;

// URL parameter updates
setSearchParams({ q: trimmedKeyword, page: '1' });
setSearchParams({ q: searchKeyword, page: page.toString() });
```

**URL Structure:**
- **Search Query:** `/search?q=music&page=2`
- **Single Page:** `/search?q=fashion`
- **Empty Search:** `/search`

### 3. Search Results Display
**Purpose:** Display search results in responsive card layout

**Key Code:**
```jsx
<div className={styles.searchResults}>
  {searchResults.map((post) => (
    <div key={post.postSlug} className={styles.searchResultCard}>
      <Link to={`/article/${post.postSlug}`} className={styles.searchResultLink}>
        <div className={styles.resultContent}>
          <div className={styles.resultImage}>
            <img
              src={post.postBannerImage || '/assets/images/placeholder.jpg'}
              alt={post.title}
              className={styles.resultImageElement}
            />
          </div>
          <div className={styles.resultInfo}>
            <div className={styles.resultMeta}>
              <span className={styles.resultDate}>
                {formatDate(post.published_datetime)}
              </span>
            </div>
            <h3 className={styles.resultTitle}>{post.title}</h3>
            <p className={styles.resultBrief}>{post.brief}</p>
          </div>
        </Link>
      </div>
  ))}
</div>
```

**Features:**
- **Responsive Layout:** Mobile stacked → Desktop grid
- **Article Cards:** Image + title + brief + date
- **Hover Effects:** Card shadow on hover
- **Link Navigation:** Click to read full article

### 4. Advanced Pagination System
**Purpose:** Navigate through large sets of search results efficiently

**Key Code:**
```jsx
// Smart pagination with ellipsis
const paginationNumbers = useMemo(() => {
  const pages = [];
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);
  
  // Always show page 1
  if (startPage > 1) {
    pages.push(<button onClick={() => handlePageChange(1)}>1</button>);
    if (startPage > 2) {
      pages.push(<span>...</span>);
    }
  }
  
  // Show middle pages
  for (let i = startPage; i <= endPage; i++) {
    pages.push(
      <button onClick={() => handlePageChange(i)}>
        {i}
      </button>
    );
  }
  
  // Always show last page
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pages.push(<span>...</span>);
    }
    pages.push(<button onClick={() => handlePageChange(totalPages)}>{totalPages}</button>);
  }
  
  return pages;
}, [currentPage, totalPages, searchKeyword]);
```

**Pagination Features:**
- **Smart Display:** Shows current page ± 2 pages
- **Ellipsis:** For large page counts
- **First/Last Page:** Always visible
- **Active State:** Current page highlighted
- **URL Sync:** Page changes update URL

### 5. Loading and Empty States
**Purpose:** Provide appropriate feedback for different states

**Key Code:**
```jsx
// Loading state
{showLoading ? (
  <div className={styles.loadingState}>
    <div className={styles.searching}>Searching...</div>
  </div>
) : (
  // Search results or empty state
)}

// Initial state
{!searchKeyword && (
  <div className={styles.initialState}>
    <p className={styles.initialStateTitle}>Enter a search term</p>
    <p className={styles.initialStateMessage}>
      Type keywords in the search box above to find articles.
    </p>
  </div>
)}

// No results state
{!showLoading && searchResults.length === 0 && (
  <div className={styles.noResults}>
    <p className={styles.noResultsTitle}>No results found</p>
    <p className={styles.noResultsMessage}>
      We couldn't find any articles matching "{searchKeyword}".
    </p>
    <p className={styles.noResultsSuggestion}>
      Try using different keywords or check your spelling.
    </p>
  </div>
)}
```

**State Types:**
- **Loading:** Shows during API calls
- **Initial:** Prompt for user to search
- **No Results:** Helpful message with suggestions
- **Results:** Shows search results with count

## Data Management

### API Integration
```javascript
// searchApi.js
export const searchApi = createApi({
  reducerPath: 'searchApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    searchPosts: builder.query({
      query: ({ searchType, searchValue, page = 1, limit = 10 }) => {
        const payload = {
          client: "1740025035189",
          domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
          search_type: searchType,
          keyword: searchValue,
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
```

### Data Processing
```javascript
// Search results extraction
const searchResults = searchResponse?.data || [];
const totalResults = searchResponse?.total_post_count || 0;
const totalPages = Math.ceil(totalResults / postsPerPage);

// Date formatting utility
const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
```

## UI Components

### Search Form
```jsx
<form onSubmit={handleSearch} className={styles.searchForm}>
  <input
    type="text"
    value={searchInput}
    onChange={handleInputChange}
    placeholder="Search articles..."
    className={styles.searchInput}
  />
  <button type="submit" className={styles.searchButton}>
    Search
  </button>
</form>
```

### Search Result Card
```jsx
<div className={styles.searchResultCard}>
  <Link to={`/article/${post.postSlug}`} className={styles.searchResultLink}>
    <div className={styles.resultContent}>
      <div className={styles.resultImage}>
        <img
          src={post.postBannerImage || '/assets/images/placeholder.jpg'}
          alt={post.title}
          className={styles.resultImageElement}
        />
      </div>
      <div className={styles.resultInfo}>
        <div className={styles.resultMeta}>
          <span className={styles.resultDate}>
            {formatDate(post.published_datetime)}
          </span>
        </div>
        <h3 className={styles.resultTitle}>{post.title}</h3>
        <p className={styles.resultBrief}>{post.brief}</p>
      </div>
    </div>
  </Link>
</div>
```

### Pagination Component
```jsx
<div className={styles.pagination}>
  {paginationNumbers}
</div>
```

## Styling Approach

### Responsive Design
```css
/* Mobile-first responsive design */
.searchForm {
  display: flex;
  gap: 1rem;
  max-width: 48rem;
  margin: 0 auto 2rem;
}

@media (max-width: 640px) {
  .searchForm {
    flex-direction: column;
    max-width: 100%;
  }
}

.resultContent {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  padding: 1.5rem;
}

@media (min-width: 768px) {
  .resultContent {
    grid-template-columns: 240px 1fr;
    gap: 1.5rem;
  }
}
```

### Typography Hierarchy
```css
.searchTitle {
  font-size: 2rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 2rem;
  color: #000000;
}

.resultTitle {
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.4;
  color: #1f2937;
  margin: 0;
  line-clamp: 2;
  overflow: hidden;
}

.resultBrief {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  margin: 0;
  line-clamp: 2;
  overflow: hidden;
}
```

### Interactive Elements
```css
.searchInput {
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.searchInput:focus {
  border-color: #9ca3af;
  box-shadow: 0 0 0 3px rgba(156, 163, 175, 0.1);
}

.searchResultCard:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.pageButton:hover {
  background-color: #f3f4f6;
}

.activePage {
  background-color: #000000;
  color: #ffffff;
  border-color: #000000;
}
```

## Performance Optimizations

### Conditional API Calls
```javascript
// Skip search until keyword is provided
const { data: searchResponse, isLoading } = useSearchPostsQuery({
  searchType: 'keyword',
  searchValue: searchKeyword,
  page: currentPage,
  limit: postsPerPage
}, {
  skip: !searchKeyword
});
```

### Memoization
```javascript
// Prevent unnecessary re-calculations
const paginationNumbers = useMemo(() => {
  // Complex pagination logic
}, [currentPage, totalPages, searchKeyword]);
```

### Image Optimization
```jsx
// Responsive image loading
<img
  src={post.postBannerImage || '/assets/images/placeholder.jpg'}
  alt={post.title}
  className={styles.resultImageElement}
/>
```

## User Experience Features

### Search Flow
1. **Input:** User types search term
2. **Submit:** User submits form (button or Enter)
3. **Loading:** Shows "Searching..." state
4. **Results:** Displays search results
5. **Navigation:** User can browse through pages
6. **Selection:** User clicks to read article

### URL Persistence
- **Search Query:** Maintained in URL
- **Page Number:** Maintained in URL
- **Shareable Links:** Direct URLs work correctly
- **Browser History:** Back/forward works

### Responsive Experience
- **Mobile:** Stacked layout, full-width form
- **Tablet:** Optimized 2-column grid
- **Desktop:** Fixed image column + content column

## Error Handling

### Input Validation
```javascript
// Search input validation
const handleSearch = (e) => {
  e.preventDefault();
  const trimmedKeyword = searchInput.trim();
  if (trimmedKeyword) {
    setSearchParams({ q: trimmedKeyword, page: '1' });
    setIsSearching(true);
  }
};
```

### API Error Handling
```javascript
// Graceful error handling
const { data: searchResponse, error } = useSearchPostsQuery({
  searchType: 'keyword',
  searchValue: searchKeyword,
  page: currentPage,
  limit: postsPerPage
});
```

### Empty State Handling
```jsx
{!showLoading && searchResults.length === 0 && (
  <div className={styles.noResults}>
    <p className={styles.noResultsTitle}>No results found</p>
    <p className={styles.noResultsMessage}>
      We couldn't find any articles matching "{searchKeyword}".
    </p>
    <p className={styles.noResultsSuggestion}>
      Try using different keywords or check your spelling.
    </p>
  </div>
)}
```

## Integration Points

### Router Configuration
```javascript
// router.jsx
{ path: 'search', element: <SearchPage /> }
```

### URL Structure
- **Search:** `/search?q=music`
- **Paginated:** `/search?q=music&page=2`
- **Empty:** `/search`

### Navigation Integration
```jsx
// From Header component
<Link to="/search?q=music">Search</Link>

// From other components
<Link to={`/search?q=${keyword}`>{keyword}</Link>
```

## Future Enhancements

### Potential Improvements
- **Auto-complete:** Search suggestions as user types
- **Advanced Filters:** Date range, category filters
- **Search History:** Recent searches dropdown
- **Infinite Scroll:** Replace pagination with infinite loading
- **Voice Search:** Voice search capability
- **Saved Searches:** User can save favorite searches

### Performance Optimizations
- **Debouncing:** Prevent excessive API calls during typing
- **Caching:** Cache search results for faster subsequent searches
- **Lazy Loading:** Load images as needed
- **Virtual Scrolling:** For very large result sets

### UX Enhancements
- **Search Highlighting:** Highlight search terms in results
- **Search Suggestions:** Provide related search terms
- **Keyboard Shortcuts:** Keyboard shortcuts for search
- **Search Analytics:** Track popular searches
- **A/B Testing:** Test different search interfaces

## Testing Strategy

### Manual Testing Checklist
- [ ] Search form works with button and Enter key
- [ ] URL parameters work correctly
- ] Search results display correctly
- ] Empty states display appropriately
- ] Pagination functions properly
- ] Responsive design works on all devices
- ] Error handling works gracefully
- ] Performance is acceptable

### Automated Testing
```javascript
describe('SearchPage', () => {
  test('renders initial state', () => {
    render(<SearchPage />);
    expect(screen.getByText('Search')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search articles...')).toBeInTheDocument();
  });

  test('handles search submission', async () => {
    render(<SearchPage />);
    const input = screen.getByPlaceholderText('Search articles...');
    const button = screen.getByText('Search');
    
    fireEvent.change(input, { target: { value: 'test' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });
  });
});
```

## Conclusion

The SearchPage provides a robust, user-friendly search experience with comprehensive error handling and responsive design. It integrates seamlessly with the existing application architecture and follows established patterns for data management and styling.
