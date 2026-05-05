import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSearchPostsQuery } from '../features/search/searchApi';
import styles from './SearchPage.module.css';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchKeyword = searchParams.get('q') || '';
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const postsPerPage = 10;
  
  // Search form state
  const [searchInput, setSearchInput] = useState(searchKeyword);
  
  // Sync searchInput with URL parameter
  useEffect(() => {
    setSearchInput(searchKeyword);
  }, [searchKeyword]);
  
  // Fetch search results
  const { data: searchResponse, isLoading } = useSearchPostsQuery({
    searchType: 'keyword',
    keyword: searchKeyword,
    page: currentPage,
    limit: postsPerPage
  }, {
    skip: !searchKeyword
  });
  
  const searchResults = searchResponse?.data || [];
  const totalResults = searchResponse?.total_post_count || 0;
  const totalPages = Math.ceil(totalResults / postsPerPage);
  
  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedKeyword = searchInput.trim();
    if (trimmedKeyword) {
      setSearchParams({ q: trimmedKeyword, page: '1' });
    } else {
      // Clear search if input is empty
      setSearchParams({});
    }
  };
  
  // Handle search input change
  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };
  
  // Handle page change
  const handlePageChange = (page) => {
    setSearchParams({ q: searchKeyword, page: page.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  // Calculate pagination display
  const paginationNumbers = useMemo(() => {
    if (totalPages <= 1) return [];
    
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    
    // Adjust start if near beginning
    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    // Adjust end if near end
    if (endPage - startPage + 1 < maxVisible && startPage > 1) {
      endPage = Math.min(totalPages, startPage + maxVisible - 1);
    }
    
    // Always show page 1
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className={`${styles.pageButton} ${currentPage === 1 ? styles.activePage : ''}`}
        >
          1
        </button>
      );
      
      if (startPage > 2) {
        pages.push(<span key="ellipsis-start" className={styles.ellipsis}>...</span>);
      }
    }
    
    // Show middle pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`${styles.pageButton} ${i === currentPage ? styles.activePage : ''}`}
        >
          {i}
        </button>
      );
    }
    
    // Always show last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(<span key="ellipsis-end" className={styles.ellipsis}>...</span>);
      }
      
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className={`${styles.pageButton} ${currentPage === totalPages ? styles.activePage : ''}`}
        >
          {totalPages}
        </button>
      );
    }
    
    return pages;
  }, [currentPage, totalPages, searchKeyword]);
  
  return (
    <div className={styles.searchPage}>
      <div className={styles.searchContainer}>
        <h1 className={styles.searchTitle}>Search</h1>
        
        {/* Search Form */}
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
        
        {/* Search Results */}
        {searchKeyword && (
          <>
            {isLoading ? (
              <div className={styles.loadingState}>
                <div className={styles.searching}>Searching...</div>
              </div>
            ) : (
              <>
                {/* Results Count */}
                <div className={styles.resultsCount}>
                  Found {totalResults} results for "{searchKeyword}"
                </div>
                
                {/* Search Results List */}
                {searchResults.length > 0 ? (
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
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  !isLoading && (
                    <div className={styles.noResults}>
                      <p className={styles.noResultsTitle}>No results found</p>
                      <p className={styles.noResultsMessage}>
                        We couldn't find any articles matching "{searchKeyword}".
                      </p>
                      <p className={styles.noResultsSuggestion}>
                        Try using different keywords or check your spelling.
                      </p>
                    </div>
                  )
                )}
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className={styles.pagination}>
                    {paginationNumbers}
                  </div>
                )}
              </>
            )}
          </>
        )}
        
        {/* Initial State */}
        {!searchKeyword && (
          <div className={styles.initialState}>
            <p className={styles.initialStateTitle}>Enter a search term</p>
            <p className={styles.initialStateMessage}>
              Type keywords in the search box above to find articles.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
