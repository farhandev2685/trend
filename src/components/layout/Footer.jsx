import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetCategoriesQuery } from '../../features/categories/categoriesApi';
import styles from './Footer.module.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const { data: categoriesData = [] } = useGetCategoriesQuery();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    setIsSubscribing(true);
    setMessage('Subscribing...');
    setMessageType('info');

    try {
      const response = await fetch('/api/subscribe.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      
      const data = await response.json();
      
      if (data.success) {
        setMessage("You've successfully subscribed! Stay tuned.");
        setMessageType('success');
        setEmail('');
      } else {
        throw new Error('Subscription failed');
      }
    } catch (error) {
      setMessage('Failed to subscribe. Please try again.');
      setMessageType('error');
    } finally {
      setIsSubscribing(false);
    }
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Split categories into two columns
  const firstColumn = categoriesData.slice(0, 3);
  const secondColumn = categoriesData.slice(3);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {/* Logo */}
        <div className={styles.logoContainer}>
          <img src="/assets/logo-dark.png" alt="TrendBrewers" className={styles.logo} />
        </div>

        {/* Main Content */}
        <div className={styles.footerContent}>
          {/* Links Section */}
          <div className={styles.linksSection}>
            <div className={styles.linksGrid}>
              {/* Static Links */}
              <div className={styles.linkColumn}>
                <div className={styles.linkItem}>
                  <Link to="/about-us" className={styles.footerLink}>About Us</Link>
                </div>
                <div className={styles.linkItem}>
                  <Link to="/terms-and-conditions" className={styles.footerLink}>Terms & Conditions</Link>
                </div>
                <div className={styles.linkItem}>
                  <Link to="/privacy-policy" className={styles.footerLink}>Privacy Policy</Link>
                </div>
              </div>

              {/* Categories Column 1 */}
              <div className={styles.linkColumn}>
                {firstColumn.map((category, index) => (
                  <div key={category.categorySlug} className={styles.linkItem}>
                    <Link 
                      to={`/category/${category.categorySlug}`} 
                      className={styles.footerLink}
                    >
                      {category.categoryName}
                    </Link>
                  </div>
                ))}
              </div>

              {/* Categories Column 2 */}
              <div className={styles.linkColumn}>
                {secondColumn.map((category, index) => (
                  <div key={category.categorySlug} className={styles.linkItem}>
                    <Link 
                      to={`/category/${category.categorySlug}`} 
                      className={styles.footerLink}
                    >
                      {category.categoryName}
                    </Link>
                  </div>
                ))}
                {secondColumn.length === 0 && (
                  <div className={styles.linkItem}>&nbsp;</div>
                )}
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className={styles.newsletterSection}>
            <div className={styles.newsletterTitle}>Subscribe to our newsletter:</div>
            <form onSubmit={handleSubmit} className={styles.newsletterForm}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className={styles.emailInput}
                disabled={isSubscribing}
              />
              <button
                type="submit"
                className={styles.subscribeButton}
                disabled={isSubscribing}
              >
                <span>{isSubscribing ? 'Subscribing...' : 'Subscribe'}</span>
              </button>
            </form>
            
            {message && (
              <div className={`${styles.message} ${styles[messageType]}`}>
                {message}
              </div>
            )}

            {/* Social Links */}
            <div className={styles.socialLinks}>
              <a
                href="https://www.facebook.com/trendbrewers" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.socialLink}
              >
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a 
                href="https://www.instagram.com/trendbrewers/?hl=en" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.socialLink}
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a 
                href="https://www.youtube.com/@TrendBrewers" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.socialLink}
              >
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          © 2026 TrendBrewers, Performist PTE Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
