import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearchPostsQuery } from '../../features/search/searchApi';
import LazyBackgroundImage from '../ui/LazyBackgroundImage';
import styles from './Music.module.css';

const Music = () => {
  // Initialize with cached data if available
  const [musicPosts, setMusicPosts] = useState(() => {
    try {
      const cached = localStorage.getItem('musicPosts');
      return cached ? JSON.parse(cached) : { featured: null, regular: [] };
    } catch {
      return { featured: null, regular: [] };
    }
  });

  // Fetch music posts
  const { data: musicData, isLoading } = useSearchPostsQuery({ 
    searchType: 'category', 
    keyword: 'music', 
    page: 1, 
    limit: 1000 
  });

  useEffect(() => {
    if (musicData?.data) {
      const posts = [...musicData.data].sort((a, b) => {
        const dateA = new Date(a.published_datetime || 0);
        const dateB = new Date(b.published_datetime || 0);
        return dateB - dateA;
      });

      const featuredPost = posts.length > 0 ? posts[0] : null;
      const regularPosts = posts.slice(1, 4); // Get up to 3 regular posts

      const processedData = {
        featured: featuredPost,
        regular: regularPosts
      };

      setMusicPosts(processedData);
      
      // Cache the data
      try {
        localStorage.setItem('musicPosts', JSON.stringify(processedData));
      } catch (error) {
        console.warn('Failed to cache music posts:', error);
      }
    }
  }, [musicData]);

  // Don't render if no posts available
  if (!musicPosts.featured && musicPosts.regular.length === 0) {
    return null;
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getTag = (post) => {
    // Always return "Music" as the category type for this section
    return 'Music';
  };

  return (
    <div className={styles.musicSection}>
      <div className={styles.musicContainer}>
        <div className={styles.musicHeader}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-black uppercase">Music</h2>
          <div className={styles.seeMoreLink}>
            <Link to="/category/music" className={styles.link}>See More</Link>
            <div className={styles.line}></div>
          </div>
        </div>

        <div className={styles.musicContent}>
          {/* Featured post */}
          {musicPosts.featured && (
            <Link 
              to={`/article/${musicPosts.featured.postSlug}`} 
              className={`${styles.featuredPost} group`}
            >
              <LazyBackgroundImage
                src={musicPosts.featured.postBannerImage || '/assets/images/placeholder.jpg'}
                className={styles.featuredImage}
                threshold={0.1}
                rootMargin="100px"
              >
                <div className={styles.featuredOverlay}>
                  <h3 className={`${styles.featuredTitle} group-hover:text-blue-200 transition-colors`}>
                    {musicPosts.featured.title}
                  </h3>
                  <p className={styles.featuredDescription}>
                    {musicPosts.featured.brief}
                  </p>
                </div>
              </LazyBackgroundImage>
            </Link>
          )}

          {/* Regular posts */}
          <div className={styles.regularPosts}>
            {musicPosts.regular.map((post, index) => (
              <Link 
                key={post.postSlug || index}
                to={`/article/${post.postSlug}`} 
                className={`${styles.regularPost} group hover:bg-gray-50 transition-colors`}
              >
                <div className={`${styles.postBorder} ${index > 0 ? styles.borderBottom : ''}`}>
                  <div className={styles.postContent}>
                    <h3 className={styles.postTag}>{getTag(post)}</h3>
                    <p className={styles.postDate}>{formatDate(post.published_datetime)}</p>
                    <p className={styles.postTitle}>
                      {post.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}

            {/* Fill remaining slots if fewer than 3 posts */}
            {Array.from({ length: Math.max(0, 3 - musicPosts.regular.length) }).map((_, index) => (
              <div key={`empty-${index}`} className={styles.postBorder}>
                <div className={styles.postContent}>
                  <h3 className={styles.postTag}>Music</h3>
                  <p className={styles.postDate}>No date available</p>
                  <p className={styles.postTitle}>No music posts available</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Music;
