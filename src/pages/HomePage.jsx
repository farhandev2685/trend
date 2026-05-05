import React, { useState, useEffect } from 'react';
import { useGetHomeFeedQuery } from '../features/home/homeApi';
import Hero from '../components/home/Hero';
import LatestPosts from '../components/home/LatestPosts';
import Music from '../components/home/Music';
import Fashion from '../components/home/Fashion';
import Lifestyle from '../components/home/Lifestyle';
import Comicon from '../components/home/Comicon';

const HomePage = () => {
  const { data, isLoading, isError } = useGetHomeFeedQuery();
  const [cachedData, setCachedData] = useState(null);

  // Load cached data on mount
  useEffect(() => {
    const cached = localStorage.getItem('homeFeedCache');
    if (cached) {
      const parsed = JSON.parse(cached);
      // Check if cache is less than 1 hour old
      if (Date.now() - parsed.timestamp < 3600000) {
        setCachedData(parsed.data);
      }
    }
  }, []);

  // Update cache when new data arrives
  useEffect(() => {
    if (data && !isLoading) {
      setCachedData(data);
      localStorage.setItem('homeFeedCache', JSON.stringify({
        data,
        timestamp: Date.now()
      }));
    }
  }, [data, isLoading]);

  // Use cached data as fallback, or show loading state if no cache
  const displayData = isLoading ? cachedData : data;

  // Show nothing while loading if no cached data
  if (isLoading && !cachedData) {
    return (
      <div className="relative py-12 min-h-[90vh]">
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Hero 
        mainPost={displayData.mainPost} 
        carouselPosts={displayData.carouselPosts} 
      />
      
      {/* Latest Posts Section */}
      <LatestPosts />
      
      {/* Music Section */}
      <Music />
      
      {/* Fashion Section */}
      <Fashion />
      
      {/* Lifestyle Section */}
      <Lifestyle />
      
      {/* Comicon Section */}
      <Comicon />
    </div>
  );
};

export default HomePage;
