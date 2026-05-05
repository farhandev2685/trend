import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useGetCategoriesQuery } from '../features/categories/categoriesApi';
import { useSearchPostsQuery } from '../features/search/searchApi';
import CategorySkeleton from '../components/ui/CategorySkeleton';
import LazyImage from '../components/ui/LazyImage';
import styles from './CategoryPage.module.css';

const CategoryPage = () => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get current page and sort from URL params
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const sortBy = searchParams.get('sort') || 'newest';
  
  const postsPerPage = 9;
  
  // Fetch categories to get category name
  const { data: categoriesData = [], isLoading: isCategoriesLoading } = useGetCategoriesQuery();
  
  // Fetch posts for this category
  const { data: postsResponse, isLoading: isPostsLoading } = useSearchPostsQuery({
    searchType: 'category',
    searchValue: slug,
    page: 1,
    limit: 1000 // Fetch all for client-side sorting
  });

  // Single loading state - wait for BOTH to complete
  const isEverythingLoaded = !isCategoriesLoading && !isPostsLoading && categoriesData.length > 0 && postsResponse;

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Find category name from slug
  const categoryName = useMemo(() => {
    // Only show category name when everything is loaded
    if (!isEverythingLoaded) {
      return null; // Return null while loading
    }
    const category = categoriesData.find(cat => cat.categorySlug === slug);
    return category?.categoryName || slug?.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ') || 'Category';
  }, [categoriesData, slug, postsResponse, isEverythingLoaded]);

  // Sort and paginate posts
  const { sortedPosts, totalPages, displayedPosts } = useMemo(() => {
    const posts = postsResponse?.data || [];
    
    // Sort posts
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
    
    // Paginate
    const total = Math.ceil(sorted.length / postsPerPage);
    const offset = (currentPage - 1) * postsPerPage;
    const displayed = sorted.slice(offset, offset + postsPerPage);
    
    return {
      sortedPosts: sorted,
      totalPages: total,
      displayedPosts: displayed
    };
  }, [postsResponse, sortBy, currentPage]);

  // Handle sort change
  const handleSortChange = (e) => {
    setSearchParams({ sort: e.target.value, page: '1' });
  };

  // Handle page change
  const handlePageChange = (page) => {
    setSearchParams({ sort: sortBy, page: page.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Parse tags
  const parseTag = (postTagsJson, fallback) => {
    try {
      const tags = JSON.parse(postTagsJson);
      return Array.isArray(tags) && tags.length > 0 ? tags[0] : fallback;
    } catch {
      return fallback;
    }
  };

  return (
    <div className={styles.categoryPage}>
      {/* Category Header */}
      <div className={styles.categoryHeader}>
        <div className={styles.headerContainer}>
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
            <>
              <div className={styles.titleSkeleton}></div>
              <div className={styles.breadcrumbSkeleton}>
                <div className={styles.breadcrumbLinkSkeleton}></div>
                <span className={styles.breadcrumbSeparator}>/</span>
                <div className={styles.breadcrumbCurrentSkeleton}></div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sorting Options */}
      <div className={styles.sortingSection}>
        <div className={styles.sortingContainer}>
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
            <div className={styles.sortingSkeleton}>
              <div className={styles.resultsCountSkeleton}></div>
              <div className={styles.sortControlsSkeleton}>
                <div className={styles.sortLabelSkeleton}></div>
                <div className={styles.sortSelectSkeleton}></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Articles Grid */}
      <section className={styles.articlesSection}>
        {!isEverythingLoaded ? (
          <CategorySkeleton />
        ) : (
          <div className={styles.articlesGrid}>
            {displayedPosts.length > 0 ? (
              displayedPosts.map((post) => {
                const firstTag = parseTag(post.postTagsJson, categoryName);
                
                return (
                  <Link
                    key={post.postSlug}
                    to={`/article/${post.postSlug}`}
                    className={styles.articleCard}
                  >
                    <article className={styles.articleContent}>
                      <div className={styles.articleImage}>
                        <LazyImage
                          src={post.thumbnail_500_image || '/assets/images/placeholder.jpg'}
                          threshold={0.1}
                          rootMargin="100px"
                          alt={post.title}
                          className={styles.image}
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
              })
            ) : (
              <div className={styles.emptyState}>
                <p className={styles.emptyMessage}>No articles found in this category</p>
                <Link to="/" className={styles.backButton}>Back to Home</Link>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <div className={styles.paginationContainer}>
              {/* Previous Button */}
              {currentPage > 1 && (
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={styles.paginationArrow}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrowIcon}>
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
              )}

              {/* Page Numbers */}
              {(() => {
                const startPage = Math.max(1, currentPage - 2);
                const endPage = Math.min(totalPages, currentPage + 2);
                const pages = [];

                if (startPage > 1) {
                  pages.push(
                    <button
                      key={1}
                      onClick={() => handlePageChange(1)}
                      className={styles.pageNumber}
                    >
                      1
                    </button>
                  );
                  if (startPage > 2) {
                    pages.push(<span key="ellipsis1" className={styles.ellipsis}>...</span>);
                  }
                }

                for (let i = startPage; i <= endPage; i++) {
                  pages.push(
                    <button
                      key={i}
                      onClick={() => handlePageChange(i)}
                      className={`${styles.pageNumber} ${i === currentPage ? styles.activePage : ''}`}
                    >
                      {i}
                    </button>
                  );
                }

                if (endPage < totalPages) {
                  if (endPage < totalPages - 1) {
                    pages.push(<span key="ellipsis2" className={styles.ellipsis}>...</span>);
                  }
                  pages.push(
                    <button
                      key={totalPages}
                      onClick={() => handlePageChange(totalPages)}
                      className={styles.pageNumber}
                    >
                      {totalPages}
                    </button>
                  );
                }

                return pages;
              })()}

              {/* Next Button */}
              {currentPage < totalPages && (
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  className={styles.paginationArrow}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.arrowIcon}>
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default CategoryPage;
