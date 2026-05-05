import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearchPostsQuery } from '../../features/search/searchApi';
import LazyBackgroundImage from '../ui/LazyBackgroundImage';
import styles from './LatestPosts.module.css';

const LatestPosts = () => {
  // Initialize with cached data if available
  const [processedPosts, setProcessedPosts] = useState(() => {
    try {
      const cached = localStorage.getItem('latestPosts');
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  
  // Categories to fetch latest posts from
  const categories = [
    { key: 'entertainment', display: 'Entertainment' },
    { key: 'comicon', display: 'Comicon' },
    { key: 'music', display: 'Music' }
  ];

  // Fetch posts for all categories
  const categoryQueries = categories.map(category => 
    useSearchPostsQuery({ 
      searchType: 'category', 
      keyword: category.key, 
      page: 1, 
      limit: 1000 
    })
  );

  const isLoading = categoryQueries.some(query => query.isLoading);

  useEffect(() => {
    // Process data even if loading (will use cached data first)
    const allPosts = [];
    const seenSlugs = new Set();

    // Process each category's results
    categoryQueries.forEach((query, index) => {
      const category = categories[index];
      const items = query.data?.data || [];

      if (items.length > 0) {
        // Sort by date to get latest
        const sortedItems = [...items].sort((a, b) => {
          const dateA = new Date(a.published_datetime || 0);
          const dateB = new Date(b.published_datetime || 0);
          return dateB - dateA;
        });

        const latestPost = sortedItems[0];
        const slug = latestPost.postSlug;

        // De-duplicate by slug
        if (slug && !seenSlugs.has(slug)) {
          seenSlugs.add(slug);
          allPosts.push({
            ...latestPost,
            categoryDisplay: category.display
          });
        }
      }
    });

    // Sort all posts by date (newest first)
    allPosts.sort((a, b) => {
      const dateA = new Date(a.published_datetime || 0);
      const dateB = new Date(b.published_datetime || 0);
      return dateB - dateA;
    });

    // Update state and cache if we have new data
    if (allPosts.length > 0) {
      setProcessedPosts(allPosts);
      try {
        localStorage.setItem('latestPosts', JSON.stringify(allPosts));
      } catch (error) {
        console.warn('Failed to cache latest posts:', error);
      }
    }
  }, [categoryQueries.map(q => q.data).join()]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getResponsiveImage = (post) => {
    const width = window.innerWidth;
    if (width < 400 && post.thumbnail_250_image) return post.thumbnail_250_image;
    if (width >= 1000 && post.postBannerImage) return post.postBannerImage;
    return post.thumbnail_500_image || '/assets/images/placeholder.jpg';
  };

  const [currentImages, setCurrentImages] = useState({});
  const [isUpdatingImages, setIsUpdatingImages] = useState(false);

  useEffect(() => {
    // Clear images immediately when posts change
    setCurrentImages({});
    setIsUpdatingImages(true);
    
    const updateImages = () => {
      const newImages = {};
      processedPosts.forEach((post, index) => {
        newImages[index] = getResponsiveImage(post);
      });
      setCurrentImages(newImages);
      setIsUpdatingImages(false);
    };

    // Small delay to ensure smooth transition
    const timer = setTimeout(updateImages, 10);
    
    window.addEventListener('resize', updateImages);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateImages);
    };
  }, [processedPosts]);

  // Don't show anything if no posts available (not even on first load)
  if (processedPosts.length === 0) {
    return null;
  }

  // Don't show content if images are still updating (prevents previous category images from showing)
  if (isUpdatingImages) {
    return (
      <div className={`${styles.latestPostsContainer} ${styles.latestPostsSection}`}>
        <div className={`${styles.latestPostsHeader} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0`}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl uppercase">Latest Posts</h2>
        </div>
        <div className="border-t border-b border-gray-200">
          <div className={styles.loadingContainer}>
            <div className={styles.loadingSpinner}></div>
            <p className={styles.loadingText}>Loading latest posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.latestPostsContainer} ${styles.latestPostsSection}`}>
      <div className={`${styles.latestPostsHeader} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0`}>
        <h2 className="text-2xl md:text-3xl lg:text-4xl uppercase">Latest Posts</h2>
      </div>

      <div className="border-t border-b border-gray-200">
        {processedPosts.map((post, index) => {
          let tags = [];
          try {
            // Try JSON parse first
            tags = JSON.parse(post.postTagsJson || '[]');
          } catch (error) {
            // If JSON fails, treat as comma-separated string
            if (post.postTagsJson) {
              tags = post.postTagsJson.split(',').map(tag => tag.trim()).filter(tag => tag);
            } else {
              tags = [];
            }
          }
          const firstTag = post.categoryDisplay || (Array.isArray(tags) && tags.length > 0 ? tags[0] : 'Uncategorized');
          
          return (
            <Link 
              key={post.postSlug || index}
              to={`/article/${post.postSlug || ''}`} 
              className={`${styles.postCard} group`}
            >
              <div className={`${styles.postItem} ${styles.postContent}`}>
                <span className={`${styles.postTag} w-full lg:w-96`}>{firstTag}</span>
                <div className="w-full">
                  <p className={`${styles.postTitleText} ${styles.postTitle} max-w-full`}>
                    {post.title || 'Untitled Article'}
                  </p>
                  <p className={`${styles.postDescription} w-full`}>
                    {post.brief || 'No description available.'}
                  </p>
                  <p className={styles.postDate}>{formatDate(post.published_datetime)}</p>
                </div>
                <LazyBackgroundImage
                  src={currentImages[index] || post.thumbnail_500_image}
                  className={`${styles.entertainmentImg} ${styles.postImage}`}
                  threshold={0.1}
                  rootMargin="100px"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default LatestPosts;
