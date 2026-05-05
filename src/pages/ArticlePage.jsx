import React, { useMemo, useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useGetArticleQuery } from '../features/article/articleApi';
import { useSearchPostsQuery } from '../features/search/searchApi';
import LazyImage from '../components/ui/LazyImage';
import styles from './ArticlePage.module.css';

const ArticlePage = () => {
  const { slug } = useParams();
  
  // Parse tags from JSON - moved here to fix initialization error
  const parseTagsJson = (tagsJson) => {
    try {
      const tags = JSON.parse(tagsJson);
      return Array.isArray(tags) ? tags : [];
    } catch {
      return [];
    }
  };
  
  // Scroll to top when article loads or changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Fetch article data
  const { data: article, isLoading: isArticleLoading } = useGetArticleQuery(slug);
  
  // Determine category for similar posts
  const category = useMemo(() => {
    if (!article) return 'entertainment';
    const tags = parseTagsJson(article.postTagsJson);
    return tags.length > 0 ? tags[0].toLowerCase() : 'entertainment';
  }, [article]);
  
  // Fetch similar posts from same category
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
      post => post.postSlug !== slug
    );
    
    // Shuffle and take 3
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3);
  }, [similarPostsResponse, article, slug]);
  
    
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'TRENDING';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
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
  
  // Show loading skeleton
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
  
  // If article not found after loading, show error
  if (!article) {
    return (
      <div className={styles.articlePage}>
        <div className={styles.articleContainer}>
          <div className={styles.articleContent}>
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Article Not Found</h1>
              <p style={{ color: '#6b7280', marginBottom: '2rem' }}>The article you're looking for doesn't exist or has been removed.</p>
              <Link to="/" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#000', color: '#fff', borderRadius: '0.25rem', textDecoration: 'none' }}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  const tags = parseTagsJson(article.postTagsJson);
  const firstTag = tags.length > 0 ? tags[0] : 'News';
  
  return (
    <div className={styles.articlePage}>
      <div className={styles.articleContainer}>
        <div className={styles.articleContent}>
          {/* Breadcrumb */}
          <div className={styles.breadcrumb}>
            <Link to={`/category/${category}`} className={styles.breadcrumbLink}>
              {firstTag.toUpperCase()}
            </Link>
            <span className={styles.breadcrumbSeparator}>/</span>
            <span className={styles.breadcrumbDate}>{formatDate(article.published_datetime)}</span>
          </div>
          
          {/* Article Title */}
          <div className={styles.titleSection}>
            <h1 className={styles.articleTitle}>{article.title}</h1>
            {article.brief && (
              <p className={styles.articleBrief}>{article.brief}</p>
            )}
          </div>
          
          {/* Article Image */}
          {article.postBannerImage && (
            <div className={styles.articleImageContainer}>
              <LazyImage
                src={article.postBannerImage}
                alt={article.title}
                className={styles.articleImage}
                threshold={0.01}
                rootMargin="0px"
              />
            </div>
          )}
          
          {/* Article Content */}
          <div 
            className={styles.articleBody}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          
          {/* Share Buttons */}
          <div className={styles.shareButtons}>
            <h3 className={styles.shareTitle}>Share this article:</h3>
            <button
              onClick={shareOnFacebook}
              className={`${styles.shareButton} ${styles.shareFacebook}`}
              aria-label="Share on Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </button>
            <button
              onClick={shareOnTwitter}
              className={`${styles.shareButton} ${styles.shareTwitter}`}
              aria-label="Share on X (Twitter)"
            >
              <i className="fab fa-x-twitter"></i>
            </button>
            <button
              onClick={shareOnInstagram}
              className={`${styles.shareButton} ${styles.shareInstagram}`}
              aria-label="Share on Instagram"
            >
              <i className="fab fa-instagram"></i>
            </button>
          </div>
          
          {/* Article Tags */}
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
          
          {/* Similar Posts */}
          {similarPosts.length > 0 && (
            <div className={styles.similarPosts}>
              <h3 className={styles.similarPostsTitle}>You may Also Like</h3>
              
              <div className={styles.similarPostsGrid}>
                {similarPosts.map((post) => {
                  const postTags = parseTagsJson(post.postTagsJson);
                  const postCategory = postTags.length > 0 ? postTags[0] : 'Culture';
                  
                  return (
                    <Link
                      key={post.postSlug}
                      to={`/article/${post.postSlug}`}
                      className={styles.similarPostCard}
                    >
                      {/* Image */}
                      {(post.thumbnail_500_image || post.postBannerImage) && (
                        <LazyImage
                          src={post.thumbnail_500_image || post.postBannerImage}
                          alt={post.title}
                          className={styles.similarPostImage}
                          threshold={0.1}
                          rootMargin="100px"
                        />
                      )}
                      
                      {/* Content */}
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
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
