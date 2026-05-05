# ArticlePage Component Documentation

## Overview
The ArticlePage displays a single article with full content, social sharing capabilities, article tags, and related posts suggestions. It provides an immersive reading experience with proper typography and navigation.

## File Structure
```
src/
├── pages/
│   ├── ArticlePage.jsx              # Main article page component
│   └── ArticlePage.module.css       # Article page styles
├── features/
│   └── article/
│       └── articleApi.js             # Single article API
└── features/
    └── search/
        └── searchApi.js               # API for similar posts
```

## Core Functionality

### 1. Article Data Fetching
**Purpose:** Fetch single article by slug with error handling

**Key Code:**
```jsx
// Article API integration
const { data: article, isLoading: isArticleLoading } = useGetArticleQuery(slug);

// Error handling - redirect if not found
if (!isArticleLoading && !article) {
  return <Navigate to="/" replace />;
}
```

**API Configuration:**
```javascript
// articleApi.js
getArticle: builder.query({
  query: (slug) => {
    const payload = {
      client: "1740025035189",
      domain_uid: "vRx6F/mRa6w+algDo4n43anZM8g7b8vuE3ubhbgXklY=",
      post_slug: slug,  // Correct parameter name
      exp: Math.floor(Date.now() / 1000) + 3600
    };
    return {
      url: 'post_details.php',
      method: 'POST',
      body: payload,
      headers: { 'Authorization': `Bearer ${jwt}` }
    };
  },
  transformResponse: (response) => {
    if (response && response.status && response.status.status === "1" && response.data && response.data.length > 0) {
      return response.data[0];
    }
    return null;
  },
})
```

### 2. Similar Posts System
**Purpose:** Display 3 random posts from the same category

**Key Code:**
```jsx
// Determine category from article tags
const category = useMemo(() => {
  if (!article) return 'entertainment';
  const tags = parseTagsJson(article.postTagsJson);
  return tags.length > 0 ? tags[0].toLowerCase() : 'entertainment';
}, [article]);

// Fetch similar posts
const { data: similarPostsResponse } = useSearchPostsQuery({
  searchType: 'category',
  searchValue: category,
  page: 1,
  limit: 50
}, {
  skip: !article // Don't fetch until we have the article
});

// Get 3 random similar posts (excluding current article)
const similarPosts = useMemo(() => {
  if (!similarPostsResponse?.data || !article) return [];
  
  const filtered = similarPostsResponse.data.filter(
    post => post.postSlug !== article.postSlug && post.postSlug !== article.slug
  );
  
  // Shuffle and take 3
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}, [similarPostsResponse, article]);
```

**Features:**
- Category detection from article tags
- Random selection for variety
- Excludes current article
- Conditional fetching (only after article loads)

### 3. Social Sharing System
**Purpose:** Enable users to share articles on social media

**Key Code:**
```jsx
// Share functions
const shareOnFacebook = () => {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer');
};

const shareOnTwitter = () => {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(article?.title || '');
  window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'noopener,noreferrer');
};

const shareOnInstagram = () => {
  alert('Instagram does not support direct web sharing. Please share via the Instagram app.');
};

// Share buttons UI
<div className={styles.shareButtons}>
  <h3 className={styles.shareTitle}>Share this article:</h3>
  <button onClick={shareOnFacebook} className={`${styles.shareButton} ${styles.shareFacebook}`}>
    <i className="fab fa-facebook-f"></i>
  </button>
  <button onClick={shareOnTwitter} className={`${styles.shareButton} ${styles.shareTwitter}`}>
    <i className="fab fa-x-twitter"></i>
  </button>
  <button onClick={shareOnInstagram} className={`${styles.shareButton} ${styles.shareInstagram}`}>
    <i className="fab fa-instagram"></i>
  </button>
</div>
```

**Features:**
- Facebook sharing with URL
- Twitter sharing with URL + title
- Instagram with informational message
- Brand-colored buttons with hover effects

### 4. Tag System
**Purpose:** Display article tags as clickable category links

**Key Code:**
```jsx
// Parse tags from JSON
const parseTagsJson = (tagsJson) => {
  try {
    const tags = JSON.parse(tagsJson);
    return Array.isArray(tags) ? tags : [];
  } catch {
    return [];
  }
};

// Tag display
{tags.length > 0 && (
  <div className={styles.tagsSection}>
    <div className={styles.tagsContainer}>
      {tags.map((tag, index) => (
        <Link
          key={index}
          to={`/category/${tag.toLowerCase()}`}
          className={styles.tag}
        >
          {tag}
        </Link>
      ))}
    </div>
  </div>
)}
```

**Features:**
- JSON parsing with error handling
- Clickable tags linking to category pages
- Responsive tag layout
- Hover effects

### 5. Scroll Management
**Purpose:** Ensure articles always start from top

**Key Code:**
```jsx
// Scroll to top when article loads or changes
useEffect(() => {
  window.scrollTo(0, 0);
}, [slug]);
```

**Benefits:**
- Consistent reading experience
- Prevents mid-page loading
- Works on navigation and refresh

## UI Components

### 1. Breadcrumb Navigation
**Purpose:** Show category and publication date

**Key Code:**
```jsx
<div className={styles.breadcrumb}>
  <Link to={`/category/${category}`} className={styles.breadcrumbLink}>
    {firstTag.toUpperCase()}
  </Link>
  <span className={styles.breadcrumbSeparator}>/</span>
  <span className={styles.breadcrumbDate}>{formatDate(article.published_datetime)}</span>
</div>
```

### 2. Article Header
**Purpose:** Article title and optional brief description

**Key Code:**
```jsx
<div className={styles.titleSection}>
  <h1 className={styles.articleTitle}>{article.title}</h1>
  {article.brief && (
    <p className={styles.articleBrief}>{article.brief}</p>
  )}
</div>
```

### 3. Banner Image
**Purpose:** Featured article image with responsive sizing

**Key Code:**
```jsx
{article.postBannerImage && (
  <div className={styles.articleImageContainer}>
    <img
      src={article.postBannerImage}
      alt={article.title}
      className={styles.articleImage}
    />
  </div>
)}
```

### 4. Article Content
**Purpose:** Render full HTML content safely

**Key Code:**
```jsx
<div 
  className={styles.articleBody}
  dangerouslySetInnerHTML={{ __html: article.content }}
/>
```

**Content Styling:**
```css
.articleBody h2 {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  margin-top: 3rem;
}

.articleBody p {
  font-size: 1.125rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  color: #374151;
}

.articleBody blockquote {
  border-left: 4px solid #ef4444;
  padding-left: 1.5rem;
  margin: 2rem 0;
}

.articleBody blockquote p {
  color: #ef4444;
  font-size: 1.5rem;
  line-height: 1.4;
  font-weight: 500;
}
```

### 5. Similar Posts Section
**Purpose:** Recommend related articles

**Key Code:**
```jsx
{similarPosts.length > 0 && (
  <div className={styles.similarPosts}>
    <h3 className={styles.similarPostsTitle}>You may Also Like</h3>
    
    <div className={styles.similarPostsGrid}>
      {similarPosts.map((post) => {
        const postTags = parseTagsJson(post.postTagsJson);
        const postCategory = postTags.length > 0 ? postTags[0] : 'Culture';
        
        return (
          <Link key={post.postSlug} to={`/article/${post.postSlug}`} className={styles.similarPostCard}>
            {(post.thumbnail_500_image || post.postBannerImage) && (
              <img
                src={post.thumbnail_500_image || post.postBannerImage}
                alt={post.title}
                className={styles.similarPostImage}
              />
            )}
            <div className={styles.similarPostContent}>
              <span className={styles.similarPostCategory}>
                {postCategory.toUpperCase()}
              </span>
              <h4 className={styles.similarPostTitle}>{post.title}</h4>
              {(post.author_name || post.fullName) && (
                <p className={styles.similarPostAuthor}>
                  By {post.author_name || post.fullName}
                </p>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  </div>
)}
```

## Loading States

### Skeleton Loader
**Purpose:** Provide visual feedback during loading

**Key Code:**
```jsx
// Loading skeleton structure
if (isArticleLoading) {
  return (
    <div className={styles.articlePage}>
      <div className={styles.articleContainer}>
        <div className={styles.articleContent}>
          {/* Breadcrumb Skeleton */}
          <div className={styles.breadcrumbSkeleton}>
            <div className={styles.breadcrumbItemSkeleton}></div>
            <span className={styles.breadcrumbSeparator}>/</span>
            <div className={styles.breadcrumbItemSkeleton}></div>
          </div>
          
          {/* Title Skeleton */}
          <div className={styles.titleSkeleton}></div>
          <div className={styles.titleSkeleton} style={{ width: '70%' }}></div>
          
          {/* Brief Skeleton */}
          <div className={styles.briefSkeleton}></div>
          <div className={styles.briefSkeleton} style={{ width: '90%' }}></div>
          
          {/* Image Skeleton */}
          <div className={styles.imageSkeleton}></div>
          
          {/* Content Skeleton */}
          {[...Array(8)].map((_, i) => (
            <div key={i} className={styles.contentSkeleton}></div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

**Skeleton Features:**
- Realistic layout matching final content
- Shimmer animation effect
- Maintains layout stability
- Multiple content lines

### Error State
**Purpose:** Handle article not found gracefully

**Key Code:**
```jsx
if (!article) {
  return (
    <div className={styles.articlePage}>
      <div className={styles.articleContainer}>
        <div className={styles.articleContent}>
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Article Not Found</h1>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/" style={{ 
              padding: '0.75rem 1.5rem', 
              backgroundColor: '#000', 
              color: '#fff', 
              borderRadius: '0.25rem', 
              textDecoration: 'none' 
            }}>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Data Management

### Tag Parsing Utility
```jsx
const parseTagsJson = (tagsJson) => {
  try {
    const tags = JSON.parse(tagsJson);
    return Array.isArray(tags) ? tags : [];
  } catch {
    return [];
  }
};
```

### Date Formatting Utility
```jsx
const formatDate = (dateString) => {
  if (!dateString) return 'TRENDING';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
```

## Styling Approach

### Typography Hierarchy
```css
.articleTitle {
  font-size: 1.875rem; /* mobile */
  font-weight: 700;
  line-height: 1.2;
}

@media (min-width: 768px) {
  .articleTitle {
    font-size: 2.25rem; /* tablet */
  }
}

@media (min-width: 1024px) {
  .articleTitle {
    font-size: 3rem; /* desktop */
  }
}
```

### Reading Experience
```css
.articleContent {
  max-width: 1000px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
}

.articleBody p {
  font-size: 1.125rem;
  line-height: 1.7;
  color: #374151;
  margin-bottom: 1.5rem;
}
```

### Responsive Design
```css
/* Mobile-first approach */
@media (max-width: 768px) {
  .similarPostsGrid {
    grid-template-columns: 1fr;
  }
  
  .similarPostCard {
    flex-direction: row;
    gap: 0.75rem;
  }
  
  .similarPostImage {
    width: 120px;
    height: 120px;
    flex-shrink: 0;
  }
}
```

## Performance Optimizations

### Conditional Data Fetching
```jsx
// Skip similar posts fetch until article loads
const { data: similarPostsResponse } = useSearchPostsQuery({
  searchType: 'category',
  searchValue: category,
  page: 1,
  limit: 50
}, {
  skip: !article // Don't fetch until we have the article
});
```

### Memoization
```jsx
// Prevent unnecessary re-calculations
const similarPosts = useMemo(() => {
  // Similar posts logic
}, [similarPostsResponse, article]);
```

### Image Optimization
```jsx
// Responsive images in similar posts
<img
  src={post.thumbnail_500_image || post.postBannerImage}
  alt={post.title}
  className={styles.similarPostImage}
/>
```

## User Experience Features

### Social Sharing
```css
.shareButton {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  transition: transform 0.2s, opacity 0.2s;
}

.shareButton:hover {
  transform: scale(1.1);
  opacity: 0.9;
}
```

### Tag Pills
```css
.tag {
  padding: 0.5rem 1rem;
  background-color: #f3f4f6;
  border-radius: 9999px;
  font-size: 0.875rem;
  color: #374151;
  transition: background-color 0.3s ease;
}

.tag:hover {
  background-color: #e5e7eb;
}
```

### Similar Posts Hover
```css
.similarPostTitle {
  font-size: 1.125rem;
  font-weight: 700;
  color: #000000;
  transition: color 0.3s ease;
}

.similarPostCard:hover .similarPostTitle {
  color: #ef4444;
}
```

## Accessibility

### Semantic HTML
```jsx
<article className={styles.articleContent}>
  <header>
    <nav className={styles.breadcrumb}>...</nav>
    <h1 className={styles.articleTitle}>...</h1>
  </header>
  <main className={styles.articleBody}>...</main>
  <section className={styles.shareButtons}>...</section>
  <footer className={styles.similarPosts}>...</footer>
</article>
```

### Focus Management
```css
.shareButton:focus-visible {
  outline: 2px solid #000000;
  outline-offset: 2px;
}

.tag:focus-visible {
  outline: 2px solid #000000;
  outline-offset: 2px;
}
```

### ARIA Labels
```jsx
<button
  onClick={shareOnFacebook}
  className={`${styles.shareButton} ${styles.shareFacebook}`}
  aria-label="Share on Facebook"
>
  <i className="fab fa-facebook-f"></i>
</button>
```

## Error Handling

### Data Validation
```jsx
// Safe property access
const title = article?.title || 'Untitled';
const content = article?.content || '';
const image = article?.postBannerImage;
```

### JSON Parsing
```jsx
// Robust tag parsing
const parseTagsJson = (tagsJson) => {
  try {
    const tags = JSON.parse(tagsJson);
    return Array.isArray(tags) ? tags : [];
  } catch {
    return [];
  }
};
```

## Integration Points

### Router Configuration
```jsx
// router.jsx
{ path: 'article/:slug', element: <ArticlePage /> }
```

### Navigation Links
```jsx
// From category pages and home page
<Link to={`/article/${post.postSlug}`}>
  {post.title}
</Link>
```

## Future Enhancements

### Potential Improvements
- **Reading Progress:** Show reading progress indicator
- **Comments System:** User comments and discussions
- **Related Content:** Better recommendation algorithm
- **Print View:** Optimized printing styles
- **Text-to-Speech:** Accessibility feature
- **Bookmarking:** Save articles for later

### Maintenance Notes
- **Content Safety:** dangerouslySetInnerHTML used with trusted content
- **Performance:** Conditional fetching prevents unnecessary API calls
- **Extensibility:** Easy to add new social platforms
- **Modularity:** Components can be reused for other content types
