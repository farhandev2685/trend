import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LazyImage from '../ui/LazyImage';
import LazyBackgroundImage from '../ui/LazyBackgroundImage';
import styles from './Hero.module.css';

const Hero = ({ mainPost, carouselPosts = [] }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);

  // Calculate cards per page based on screen size
  const getCardsPerPage = () => {
    if (window.innerWidth >= 1280) return 4; // xl
    if (window.innerWidth >= 1024) return 3; // lg
    if (window.innerWidth >= 768) return 2;  // md (tablets)
    return 1; // mobile
  };

  // Update cards per page on resize
  useEffect(() => {
    const handleResize = () => {
      setCardsPerPage(getCardsPerPage());
      setCurrentPage(0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(carouselPosts.length / cardsPerPage);
  const visibleCards = carouselPosts.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'TRENDING';
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  if (!mainPost) return null;

  return (
    <section className={`relative py-12 min-h-[100vh] ${styles.heroSectionMobile}`}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <LazyImage
          src={mainPost.thumbnail_500_image || ''}
          alt=""
          className="w-full h-full object-cover"
          threshold={0.01}
          rootMargin="0px"
        />
        <div className={`absolute inset-0 bg-black/70 ${styles.heroOverlay}`}></div>
      </div>

      {/* Top Part - Main Featured Post */}
      <div className={`relative z-10 pt-5 pb-[200px] ${styles.customPadding} ${styles.heroSection}`}>
        <h3 className={`${styles.dateText} text-white font-light text-sm uppercase tracking-[.2em]`}>
          {formatDate(mainPost.published_datetime)}
        </h3>

        <Link to={`/article/${mainPost.postSlug || ''}`} className="block">
          <h1 className={`text-white mt-2 mb-4 max-w-[max(586px,50vw)] leading-[0.8] hover:text-red-600 transition ${styles.customTextSize} ${styles.heroTitle}`}>
            {mainPost.title || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
          </h1>
        </Link>

        <p className={`text-white/70 text-[20px] mt-[27px] max-w-[max(452px,50vw)] font-light leading-[1.5] ${styles.heroDescription}`}>
          Trendbrewers.com curates the pulse of modern culture — where high art, fashion, and pop phenomena collide.
          Experience exclusive takes, sharp perspectives, and trend analysis served with unmatched articulation
        </p>

      </div>

      {/* Bottom Part - Carousel */}
      {carouselPosts.length > 0 && (
        <div className="absolute bottom-14 z-10 px-4 flex items-center">
          {/* Left Arrow */}
          <div
            onClick={handlePrevious}
            className={`w-10 h-10 hover:bg-white/10 rounded-full transition flex items-center justify-center cursor-pointer ${currentPage === 0 ? 'opacity-50 pointer-events-none' : ''
              }`}
          >
            <i className="fa-solid fa-chevron-left text-white max-h-4 max-w-4"></i>
          </div>

          {/* Cards Wrapper */}
          <div className="w-full grid grid-cols-1 px-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 relative">
            {visibleCards.map((post, index) => (
              <Link
                key={index}
                to={`/article/${post.postSlug}`}
                className={`${styles.carouselCard} p-3 flex items-center gap-x-5 border border-[#C7C7C7] bg-white group`}
              >
                <LazyBackgroundImage
                  src={post.thumbnail_250_image}
                  className="h-[67px] w-[66px] bg-cover bg-center"
                  style={{
                    aspectRatio: '1/1'
                  }}
                  threshold={0.1}
                  rootMargin="100px"
                />
                <div className="h-[67px] flex flex-col leading-[1.2]">
                  <div className={`${styles.carouselTitle} text-black font-bold font-medium max-w-[189px] line-clamp-2 group-hover:text-red-600`}>
                    {post.title}
                  </div>
                  <div className="mt-auto text-[#C7C7C7] line-clamp-1 font-medium">
                    {post.brief}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Right Arrow */}
          <div
            onClick={handleNext}
            className={`w-10 h-10 hover:bg-white/10 rounded-full transition flex items-center justify-center cursor-pointer ${currentPage >= totalPages - 1 ? 'opacity-50 pointer-events-none' : ''
              }`}
          >
            <i className="fa-solid fa-chevron-right text-white max-h-4 max-w-4"></i>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
