# CategoryPage Component Documentation

## Overview
The CategoryPage displays all articles within a specific category with advanced filtering, sorting, and pagination capabilities. It provides a clean, organized browsing experience with synchronized loading states.

## File Structure
```
src/
├── pages/
│   ├── CategoryPage.jsx              # Main category page component
│   └── CategoryPage.module.css       # Category page styles
├── components/
│   └── ui/
│       ├── CategorySkeleton.jsx      # Skeleton loader for category page
│       └── CategorySkeleton.module.css # Skeleton styles
└── features/
    ├── categories/
    │   └── categoriesApi.js          # Categories API
    └── search/
        └── searchApi.js               # Search API for category posts
```

## Core Functionality

### 1. Category Detection
**Purpose:** Identify category name from slug and API data

**Key Code:**
```jsx
// Find category name from slug
const categoryName = useMemo(() => {
  if (!isEverythingLoaded) {
    return null; // Return null while loading
  }
  const category = categoriesData.find(cat => cat.categorySlug === slug);
  return category?.categoryName || slug?.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ') || 'Category';
}, [categoriesData, slug, isEverythingLoaded]);
```

**Features:**
- API-based category name resolution
- Fallback to slug-based name formatting
- Synchronized loading with posts data

### 2. Data Fetching Strategy
**Purpose:** Fetch categories and posts with proper loading states

**Key Code:**
```jsx
// Categories API
const { data: categoriesData = [], isLoading: isCategoriesLoading } = useGetCategoriesQuery();

// Posts API with category filtering
const { data: postsResponse, isLoading: isPostsLoading } = useSearchPostsQuery({
  searchType: 'category',
  searchValue: slug,
  page: 1,
  limit: 1000 // Fetch all for client-side sorting
});

// Synchronized loading state
const isEverythingLoaded = !isCategoriesLoading && !isPostsLoading && categoriesData.length > 0 && postsResponse;
```

**Features:**
- Dual API fetching with independent loading states
- Large limit (1000) for client-side sorting
- Synchronized loading skeleton

### 3. Advanced Sorting System
**Purpose:** Multiple sorting options for better user experience

**Key Code:**
```jsx
// Sort and paginate posts
const { sortedPosts, totalPages, displayedPosts } = useMemo(() => {
  const posts = postsResponse?.data || [];
  
  // Sort posts based on user selection
  let sorted = [...posts];
  switch (sortBy) {
    case 'oldest':
      sorted.sort((a, b) => new Date(a.published_datetime) - new Date(b.published_datetime));
      break;
    case 'title_asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'title_desc':
      sorted.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'newest':
    default:
      sorted.sort((a, b) => new Date(b.published_datetime) - new Date(a.published_datetime));
      break;
  }
  
  // Pagination
  const total = Math.ceil(sorted.length / postsPerPage);
  const offset = (currentPage - 1) * postsPerPage;
  const displayed = sorted.slice(offset, offset + postsPerPage);
  
  return { sortedPosts: sorted, totalPages: total, displayedPosts: displayed };
}, [postsResponse, sortBy, currentPage]);
```

**Sorting Options:**
- **Newest First:** Default, by publication date (newest to oldest)
- **Oldest First:** By publication date (oldest to newest)
- **Title (A-Z):** Alphabetical order ascending
- **Title (Z-A):** Alphabetical order descending

### 4. URL Parameter Management
**Purpose:** Maintain state in URL for shareable links

**Key Code:**
```jsx
// Get parameters from URL
const [searchParams, setSearchParams] = useSearchParams();
const currentPage = parseInt(searchParams.get('page')) || 1;
const sortBy = searchParams.get('sort') || 'newest';

// Update URL on sort change
const handleSortChange = (e) => {
  setSearchParams({ sort: e.target.value, page: '1' });
};

// Update URL on page change
const handlePageChange = (page) => {
  setSearchParams({ sort: sortBy, page: page.toString() });
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
```

**URL Structure:**
- `/category/music?page=2&sort=oldest`
- `/category/fashion?sort=title_asc`
- `/category/entertainment` (defaults to page 1, newest)

### 5. Pagination Component
**Purpose:** Navigate through large sets of articles

**Key Code:**
```jsx
// Smart pagination with ellipsis
const paginationNumbers = useMemo(() => {
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);
  const pages = [];

  if (startPage > 1) {
    pages.push(<button onClick={() => handlePageChange(1)}>1</button>);
    if (startPage > 2) {
      pages.push(<span>...</span>);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(
      <button 
        onClick={() => handlePageChange(i)}
        className={`${i === currentPage ? 'active' : ''}`}
      >
        {i}
      </button>
    );
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pages.push(<span>...</span>);
    }
    pages.push(<button onClick={() => handlePageChange(totalPages)}>{totalPages}</button>);
  }

  return pages;
}, [currentPage, totalPages]);
```

**Features:**
- Shows current page ± 2 pages
- Ellipsis for large page counts
- First and last page always visible
- Previous/Next navigation arrows

## UI Components

### 1. Header Section
**Purpose:** Category title and breadcrumb navigation

**Key Code:**
```jsx
// Conditional rendering based on loading state
{categoryName ? (
  <>
    <h1 className={styles.categoryTitle}>{categoryName}</h1>
    <div className={styles.breadcrumbs}>
      <Link to="/" className={styles.breadcrumbLink}>Home</Link>
      <span className={styles.breadcrumbSeparator}>/</span>
      <span className={styles.breadcrumbCurrent}>{categoryName}</span>
    </div>
  </>
) : (
  // Skeleton loading state
  <>
    <div className={styles.titleSkeleton}></div>
    <div className={styles.breadcrumbSkeleton}>...</div>
  </>
)}
```

### 2. Sorting Controls
**Purpose:** User controls for sorting and results count

**Key Code:**
```jsx
{isEverythingLoaded ? (
  <>
    <p className={styles.resultsCount}>{sortedPosts.length} articles found</p>
    <div className={styles.sortingControls}>
      <label htmlFor="sort-select" className={styles.sortLabel}>Sort by:</label>
      <select 
        id="sort-select" 
        value={sortBy}
        onChange={handleSortChange}
        className={styles.sortSelect}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="title_asc">Title (A-Z)</option>
        <option value="title_desc">Title (Z-A)</option>
      </select>
    </div>
  </>
) : (
  // Skeleton loading state
  <div className={styles.sortingSkeleton}>...</div>
)}
```

### 3. Article Grid
**Purpose:** Responsive grid of article cards

**Key Code:**
```jsx
<div className={styles.articlesGrid}>
  {displayedPosts.map((post) => {
    const firstTag = parseTag(post.postTagsJson, categoryName);
    
    return (
      <Link to={`/article/${post.postSlug}`} className={styles.articleCard}>
        <article className={styles.articleContent}>
          <div className={styles.articleImage}>
            <img
              src={post.thumbnail_500_image || '/assets/images/placeholder.jpg'}
              srcSet={`${post.thumbnail_250_image} 250w, ${post.thumbnail_500_image} 500w, ${post.thumbnail_1200_image} 1200w`}
              sizes="(max-width: 400px) 100vw, (max-width: 800px) 50vw, 33vw"
              alt={post.title}
            />
          </div>
          <div className={styles.articleInfo}>
            <div className={styles.articleMeta}>
              <span className={styles.articleTag}>{firstTag}</span>
              <span className={styles.articleDate}>{formatDate(post.published_datetime)}</span>
            </div>
            <h3 className={styles.articleTitle}>{post.title}</h3>
          </div>
        </article>
      </Link>
    );
  })}
</div>
```

## Loading States

### Synchronized Loading
**Purpose:** Prevent partial content display during loading

**Key Code:**
```jsx
// Single loading state for all components
const isEverythingLoaded = !isCategoriesLoading && !isPostsLoading && categoriesData.length > 0 && postsResponse;

// Conditional rendering
{!isEverythingLoaded ? (
  <CategorySkeleton />
) : (
  // Actual content
)}
```

**Benefits:**
- No partial content display
- Consistent loading experience
- Professional appearance
- No layout shifts

### Skeleton Loader Components

**CategorySkeleton.jsx Structure:**
```jsx
const CategorySkeleton = () => {
  return (
    <div className={styles.categorySkeleton}>
      <div className={styles.articlesGrid}>
        {[...Array(9)].map((_, index) => (
          <div key={index} className={styles.articleCard}>
            <div className={styles.imageSkeleton}></div>
            <div className={styles.articleInfo}>
              <div className={styles.metaSkeleton}>
                <div className={styles.tagSkeleton}></div>
                <div className={styles.dateSkeleton}></div>
              </div>
              <div className={styles.titleSkeleton}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
```

**Skeleton Features:**
- 9 article cards (default grid size)
- Shimmer animation effect
- Responsive grid layout
- Maintains layout stability

## Data Management

### Tag Parsing Utility
```jsx
const parseTag = (postTagsJson, fallback) => {
  try {
    const tags = JSON.parse(postTagsJson);
    return Array.isArray(tags) && tags.length > 0 ? tags[0] : fallback;
  } catch {
    return fallback;
  }
};
```

### Date Formatting Utility
```jsx
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
```

## Styling Approach

### Responsive Design
```css
/* Responsive grid */
.articlesGrid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .articlesGrid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .articlesGrid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Typography Hierarchy
```css
.categoryTitle {
  font-size: 1.875rem; /* mobile */
  font-weight: 700;
}

@media (min-width: 768px) {
  .categoryTitle {
    font-size: 2.25rem; /* tablet */
  }
}

@media (min-width: 1024px) {
  .categoryTitle {
    font-size: 3rem; /* desktop */
  }
}
```

## Performance Optimizations

### Client-Side Sorting
- **Single API Call:** Fetch all posts once (limit: 1000)
- **Local Sorting:** Sort in browser without additional API calls
- **Pagination:** Slice sorted array for display
- **Caching:** RTK Query automatic caching

### Image Optimization
```jsx
// Responsive image loading
srcSet={`${post.thumbnail_250_image} 250w, ${post.thumbnail_500_image} 500w, ${post.thumbnail_1200_image} 1200w`}
sizes="(max-width: 400px) 100vw, (max-width: 800px) 50vw, 33vw"
```

### Memoization
```jsx
// Prevent unnecessary re-calculations
const { sortedPosts, totalPages, displayedPosts } = useMemo(() => {
  // Sorting and pagination logic
}, [postsResponse, sortBy, currentPage]);
```

## User Experience Features

### Hover Effects
```css
.articleCard:hover {
  opacity: 0.9;
}

.articleTitle:hover {
  color: #dc2626 !important;
}
```

### Smooth Transitions
- **Sort Change:** Smooth fade between content
- **Page Navigation:** Scroll to top smoothly
- **Hover States:** Color and opacity transitions

### Accessibility
- **Semantic HTML:** Proper heading hierarchy
- **Keyboard Navigation:** All interactive elements accessible
- **Focus States:** Visible focus indicators
- **Screen Reader:** Proper ARIA labels

## Error Handling

### Empty State
```jsx
{displayedPosts.length === 0 && (
  <div className={styles.emptyState}>
    <p className={styles.emptyMessage}>No articles found in this category</p>
    <Link to="/" className={styles.backButton}>Back to Home</Link>
  </div>
)}
```

### Data Validation
```jsx
// Safe property access
const title = post?.title || 'Untitled';
const image = post?.thumbnail_500_image || '/assets/images/placeholder.jpg';
const date = post?.published_datetime || '';
```

## Integration Points

### Router Configuration
```jsx
// router.jsx
{ path: 'category/:slug', element: <CategoryPage /> }
```

### Navigation Links
```jsx
// From other components
<Link to={`/category/${categorySlug}`}>{categoryName}</Link>
```

## Future Enhancements

### Potential Improvements
- **Infinite Scroll:** Replace pagination with infinite loading
- **Advanced Filters:** Date range, author filters
- **Search Integration:** Search within category
- **View Modes:** Grid vs list view toggle
- **Bookmarking:** Save favorite articles

### Maintenance Notes
- **Scalable Design:** Easy to add new sorting options
- **Modular Components:** Reusable skeleton and card components
- **Consistent Patterns:** Follows established UI patterns
