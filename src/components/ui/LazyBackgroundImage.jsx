import React, { useState, useEffect, useRef } from 'react';

const LazyBackgroundImage = ({ 
  src, 
  className = '', 
  style = {},
  children,
  threshold = 0.1,
  rootMargin = '50px',
  onLoad,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const divRef = useRef(null);

  useEffect(() => {
    if (!divRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(divRef.current);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (isInView && src) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setIsLoaded(true);
        if (onLoad) onLoad();
      };
    }
  }, [isInView, src, onLoad]);

  return (
    <div 
      ref={divRef} 
      className={className}
      style={{
        ...style,
        backgroundImage: isLoaded ? `url('${src}')` : 'none',
        backgroundColor: !isLoaded ? '#f3f4f6' : 'transparent',
        transition: 'background-color 0.3s ease-in-out'
      }}
      {...props}
    >
      {!isLoaded && isInView && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '24px',
            height: '24px',
            border: '2px solid #e5e7eb',
            borderTop: '2px solid #9ca3af',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}
        />
      )}
      {children}
    </div>
  );
};

export default LazyBackgroundImage;
