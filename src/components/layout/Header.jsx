import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGetCategoriesQuery } from '../../features/categories/categoriesApi';
import styles from './Header.module.css';

const Header = () => {
  const { data: apiCategories = [], isLoading, isError } = useGetCategoriesQuery();
  const [storedCategories, setStoredCategories] = useState([]);

  // Initial fallback categories
  const initialFallback = [
    { categoryName: 'ENTERTAINMENT', categorySlug: 'entertainment' },
    { categoryName: 'MUSIC', categorySlug: 'music' },
    { categoryName: 'COMICON', categorySlug: 'comicon' },
    { categoryName: 'FASHION', categorySlug: 'fashion' },
    { categoryName: 'LIFESTYLE', categorySlug: 'lifestyle' },
    { categoryName: 'SPORTS', categorySlug: 'sports' }
  ];

  // Store API response when available
  useEffect(() => {
    if (apiCategories.length > 0) {
      setStoredCategories(apiCategories);
    }
  }, [apiCategories]);

  // Use stored categories if available, otherwise use initial fallback
  const displayCategories = (isLoading || isError || storedCategories.length === 0) 
    ? initialFallback 
    : storedCategories;

  return (
    <header>
      {/* Top Section */}
      <div className="flex flex-col px-5 md:px-10 py-6">
        {/* First line: Search - Logo - Social Links */}
        <div className="flex justify-between items-center w-full my-5 md:my-5 relative">
          {/* Search Icon */}
          <div className="w-[271px] flex justify-start">
            <Link to="/search" className="hover:opacity-80">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.8333 22.1667C17.988 22.1667 22.1667 17.988 22.1667 12.8333C22.1667 7.67868 17.988 3.5 12.8333 3.5C7.67868 3.5 3.5 7.67868 3.5 12.8333C3.5 17.988 7.67868 22.1667 12.8333 22.1667Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M24.5 24.5L19.425 19.425" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link to="/">
              <img 
                src="/assets/logo.png" 
                alt="Trendbrewers Logo" 
                className="w-[150px] md:w-[271px]"
              />
            </Link>
          </div>

          {/* Empty div for layout balance */}
          <div className="w-[271px]"></div>
        </div>
      </div>

      {/* Bottom Section - Navigation Menu */}
      <div className="border-t border-b border-[#DDDDDD] overflow-x-auto">
        <div className="mx-auto w-fit" style={{ padding: '10px 0'}}>
          <div className="flex gap-6 md:gap-[82px] text-black whitespace-nowrap px-4">
            <Link 
              to="/" 
              className={styles.navLink}
            >
              HOME
            </Link>
            {displayCategories.map((category) => (
              <Link 
                key={category.categorySlug} 
                to={`/category/${category.categorySlug}`} 
                className={styles.navLink}
              >
                {category.categoryName.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
