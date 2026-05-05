import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearchPostsQuery } from '../../features/search/searchApi';
import LazyImage from '../ui/LazyImage';
import styles from './Lifestyle.module.css';

const Lifestyle = () => {
  // Initialize with cached data if available
  const [lifestylePosts, setLifestylePosts] = useState(() => {
    try {
      const cached = localStorage.getItem('lifestylePosts');
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });

  // Fetch lifestyle posts
  const { data: lifestyleData, isLoading } = useSearchPostsQuery({ 
    searchType: 'category', 
    keyword: 'lifestyle', 
    page: 1, 
    limit: 1000 
  });

  useEffect(() => {
    if (lifestyleData?.data) {
      const posts = [...lifestyleData.data].sort((a, b) => {
        const dateA = new Date(a.published_datetime || 0);
        const dateB = new Date(b.published_datetime || 0);
        return dateB - dateA;
      });

      // Display only top 3 latest posts
      const topPosts = posts.slice(0, 3);
      setLifestylePosts(topPosts);
      
      // Cache the data
      try {
        localStorage.setItem('lifestylePosts', JSON.stringify(topPosts));
      } catch (error) {
        console.warn('Failed to cache lifestyle posts:', error);
      }
    }
  }, [lifestyleData]);

  // Don't render if no posts available
  if (lifestylePosts.length === 0) {
    return null;
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getTag = (post) => {
    // Always return "Lifestyle" as the category type for this section
    return 'Lifestyle';
  };

  const getResponsiveImage = (post) => {
    const width = window.innerWidth;
    if (width < 400 && post.thumbnail_250_image) return post.thumbnail_250_image;
    if (width >= 1000 && post.postBannerImage) return post.postBannerImage;
    return post.thumbnail_500_image || '/assets/images/placeholder.jpg';
  };

  return (
    <section className={styles.lifestyleSection}>
      {/* Section Header */}
      <div className={styles.lifestyleHeader}>
        <h2 className="text-2xl md:text-3xl lg:text-4xl text-black uppercase">Lifestyle</h2>
        <Link to="/category/lifestyle" className={styles.seeMoreLink}>
          SEE MORE
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={styles.arrowIcon}
          >
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </Link>
      </div>

      {/* Articles Grid */}
      <div className={styles.articlesGrid}>
        {lifestylePosts.map((post) => (
          <Link 
            key={post.postSlug} 
            to={`/article/${post.postSlug}`} 
            className={`${styles.articleCard} group hover:opacity-90 transition-opacity`}
          >
            <article className={styles.articleContent}>
              <div className={styles.imageContainer}>
                <LazyImage
                  src={getResponsiveImage(post)}
                  alt={post.title}
                  className={styles.articleImage}
                  threshold={0.1}
                  rootMargin="100px"
                />
              </div>
              <div className={styles.articleInfo}>
                <div className={styles.articleMeta}>
                  <span className={styles.articleTag}>{getTag(post)}</span>
                  <span className={styles.articleDate}>{formatDate(post.published_datetime)}</span>
                </div>
                <h3 className={`${styles.articleTitle} group-hover:text-red-600 transition-colors`}>
                  {post.title}
                </h3>
              </div>
            </article>
          </Link>
        ))}

        {/* Empty state - only shown if no posts at all */}
        {lifestylePosts.length === 0 && (
          <div className={styles.emptyState}>
            No lifestyle articles found
          </div>
        )}
      </div>
    </section>
  );
};

export default Lifestyle;
