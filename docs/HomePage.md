# HomePage Component Documentation

## Overview
The HomePage is the main landing page that showcases trending content across multiple categories with a hero carousel and dedicated sections for different content types.

## File Structure
```
src/
├── components/
│   └── home/
│       ├── Hero.jsx              # Hero carousel section
│       ├── Hero.module.css       # Hero component styles
│       ├── LatestPosts.jsx       # Latest posts multi-category section
│       ├── LatestPosts.module.css # Latest posts styles
│       ├── Music.jsx             # Music section (featured + regular posts)
│       ├── Music.module.css      # Music component styles
│       ├── Fashion.jsx           # Fashion section (3-card grid)
│       ├── Fashion.module.css    # Fashion component styles
│       ├── Lifestyle.jsx         # Lifestyle section (3-card grid)
│       ├── Lifestyle.module.css  # Lifestyle component styles
│       ├── Comicon.jsx           # Comicon section (3-card grid)
│       └── Comicon.module.css    # Comicon component styles
└── pages/
    └── HomePage.jsx              # Main home page component
```

## Components Breakdown

### 1. Hero.jsx
**Purpose:** Eye-catching carousel with featured posts

**Key Code:**
```jsx
// Carousel state management
const [currentPage, setCurrentPage] = useState(0);
const [visibleCards, setVisibleCards] = useState([]);

// Responsive card count calculation
const getCardCount = () => {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  if (window.innerWidth < 1280) return 3;
  return 4;
};

// Navigation handlers
const handlePrevious = () => setCurrentPage(Math.max(0, currentPage - 1));
const handleNext = () => setCurrentPage(Math.min(totalPages - 1, currentPage + 1));
```

**Features:**
- Responsive carousel (1-4 cards based on screen size)
- Smooth transitions and hover effects
- Auto-responsive image loading with srcset
- Navigation arrows with disabled states

### 2. LatestPosts.jsx
**Purpose:** Multi-category post display with full-width layout

**Key Code:**
```jsx
// Multi-category data fetching
const { data: postsData = [] } = useGetLatestPostsQuery();
const { data: fashionData = [] } = useGetFashionPostsQuery();
const { data: lifestyleData = [] } = useGetLifestylePostsQuery();
const { data: comiconData = [] } = useGetComiconPostsQuery();

// Image responsive loading
const updateEntertainmentImages = () => {
  document.querySelectorAll('.entertainmentImg').forEach(div => {
    const width = window.innerWidth;
    const img = width < 400 ? img250 : width < 800 ? img500 : img1200;
    div.style.backgroundImage = `url('${img}')`;
  });
};
```

**Features:**
- Full-width responsive layout
- Dynamic image loading based on screen size
- Hover effects with title color changes
- Multi-category integration

### 3. Music.jsx
**Purpose:** Music section with featured post and regular posts list

**Key Code:**
```jsx
// Featured post display
{featuredPost && (
  <div className={styles.featuredPost}>
    <img src={featuredPost.postBannerImage} alt={featuredPost.title} />
    <div className={styles.featuredContent}>
      <h3>{parseTag(featuredPost.postTagsJson)}</h3>
      <h2>{featuredPost.title}</h2>
    </div>
  </div>
)}

// Regular posts with array safety
const regularPosts = useMemo(() => {
  const posts = musicData?.data?.slice(1) || [];
  return [...posts].sort((a, b) => new Date(b.published_datetime) - new Date(a.published_datetime));
}, [musicData]);
```

**Features:**
- Large featured post with overlay content
- List of regular posts with sorting
- Tag parsing with fallback
- Array safety for read-only data

### 4. Fashion.jsx, Lifestyle.jsx, Comicon.jsx
**Purpose:** Consistent 3-card grid sections for different categories

**Key Code:**
```jsx
// Grid layout with responsive columns
<div className={styles.fashionGrid}>
  {posts.map((post, index) => (
    <article key={post.postSlug} className={styles.articleCard}>
      <div className={styles.articleImage}>
        <img
          src={post.thumbnail_500_image}
          srcSet={`${post.thumbnail_250_image} 250w, ${post.thumbnail_500_image} 500w, ${post.thumbnail_1200_image} 1200w`}
          sizes="(max-width: 400px) 100vw, (max-width: 800px) 50vw, 33vw"
          alt={post.title}
        />
      </div>
      <div className={styles.articleInfo}>
        <div className={styles.articleMeta}>
          <span>{parseTag(post.postTagsJson)}</span>
          <span>{formatDate(post.published_datetime)}</span>
        </div>
        <h3>{post.title}</h3>
      </div>
    </article>
  ))}
</div>
```

**Features:**
- Responsive 1-2-3 column grid
- Consistent styling across all sections
- Responsive image loading
- Tag parsing and date formatting

## Data Management

### RTK Query Integration
```jsx
// API hooks for data fetching
const { data: homeData = [] } = useGetHomeFeedQuery();
const { data: musicData = [] } = useGetMusicPostsQuery();
const { data: fashionData = [] } = useGetFashionPostsQuery();
```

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

### Date Formatting
```jsx
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
```

## Styling Approach

### CSS Modules
Each component uses scoped CSS modules for maintainability:

```css
/* Hero.module.css */
.heroSectionMobile {
  min-height: 100vh;
}

.customTextSize {
  font-size: 36px;
}

@media (min-width: 1024px) {
  .customTextSize {
    font-size: 56px;
  }
}
```

### Responsive Design
- **Mobile:** Single column, stacked layouts
- **Tablet:** 2-column grids where applicable
- **Desktop:** Full multi-column layouts

## Performance Optimizations

### Image Loading
- **srcset:** Multiple image sizes for responsive loading
- **lazy loading:** Images load as needed
- **aspect-ratio:** Prevents layout shifts

### Data Caching
- **RTK Query:** Automatic caching and background updates
- **localStorage:** Prevents fallback flash on refresh
- **No loading states:** Instant display from cache

### Array Safety
```jsx
// Prevents read-only array errors
const sortedPosts = useMemo(() => {
  const posts = data?.data || [];
  return [...posts].sort((a, b) => new Date(b.published_datetime) - new Date(a.published_datetime));
}, [data]);
```

## User Experience Features

### Hover Effects
- **Hero Cards:** Opacity change on hover
- **Article Titles:** Color change to red on hover
- **Navigation Arrows:** Background color change

### Transitions
```css
transition: color 0.3s ease;
transition: opacity 0.3s ease;
transition: background-color 0.3s ease;
```

### Accessibility
- **Semantic HTML:** Proper heading hierarchy
- **Alt Text:** All images have descriptive alt text
- **Keyboard Navigation:** All interactive elements accessible

## Integration Points

### HomePage.jsx
```jsx
// Component composition
<Hero />
<LatestPosts />
<Music />
<Fashion />
<Lifestyle />
<Comicon />
```

### Layout Integration
```jsx
// Router configuration
{ index: true, element: <HomePage /> }
```

## Error Handling

### Fallback Content
```jsx
// Empty state handling
{posts.length === 0 && (
  <div className={styles.emptyState}>
    <p>No posts found</p>
  </div>
)}
```

### Data Validation
```jsx
// Safe property access
const title = post?.title || 'Untitled';
const image = post?.thumbnail_500_image || '/placeholder.jpg';
```

## Future Enhancements

### Potential Improvements
- **Auto-playing carousel:** Optional auto-advance
- **Infinite scroll:** For LatestPosts section
- **Lazy loading:** For sections below fold
- **Analytics:** Track section interactions

### Maintenance Notes
- **Consistent patterns:** All sections follow similar structure
- **Reusable utilities:** Tag parsing, date formatting
- **Scalable design:** Easy to add new sections
