import React from 'react';
import styles from './CategorySkeleton.module.css';

const CategorySkeleton = () => {
  return (
    <div className={styles.categorySkeleton}>
      {/* Articles Grid Skeleton */}
      <div className={styles.articlesGrid}>
        {[...Array(9)].map((_, index) => (
          <div key={index} className={styles.articleCard}>
            <div className={styles.articleContent}>
              {/* Image Skeleton */}
              <div className={styles.imageSkeleton}></div>
              
              {/* Meta Skeleton */}
              <div className={styles.articleInfo}>
                <div className={styles.metaSkeleton}>
                  <div className={styles.tagSkeleton}></div>
                  <div className={styles.dateSkeleton}></div>
                </div>
                
                {/* Title Skeleton */}
                <div className={styles.titleSkeleton}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySkeleton;
