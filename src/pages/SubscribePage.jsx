import React, { useState, useEffect } from 'react';
import styles from './SubscribePage.module.css';

const SubscribePage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setMessage('Please enter your email address');
      setMessageType('error');
      return;
    }
    
    setIsSubscribing(true);
    setMessage('');
    
    try {
      // TODO: Implement actual subscription API call
      // For now, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Thank you for subscribing! You will receive a confirmation email shortly.');
      setMessageType('success');
      setEmail('');
    } catch (error) {
      setMessage('Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <div className={styles.subscribePage}>
      <div className={styles.subscribeContainer}>
        <div className={styles.subscribeContent}>
          <h1 className={styles.pageTitle}>Subscribe to TrendBrewers</h1>
          
          <div className={styles.contentCard}>
            <div className={styles.prose}>
              <p>
                Stay updated with the latest trending news, pop culture insights, technology updates, and lifestyle stories. 
                Join our community of readers who are passionate about what's shaping conversations worldwide.
              </p>
              
              <h2>What You'll Get</h2>
              <ul>
                <li>Daily curated content delivered to your inbox</li>
                <li>Exclusive insights and behind-the-scenes stories</li>
                <li>Early access to trending topics and viral content</li>
                <li>Personalized recommendations based on your interests</li>
                <li>Special features and interviews not available on the website</li>
              </ul>
              
              <h2>Subscription Form</h2>
              <form onSubmit={handleSubmit} className={styles.subscribeForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className={styles.formInput}
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className={styles.submitButton}
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe Now'}
                </button>
              </form>
              
              {message && (
                <div className={`${styles.message} ${styles[messageType]}`}>
                  {message}
                </div>
              )}
              
              <div className={styles.privacyNote}>
                <p>
                  We respect your privacy. You can unsubscribe at any time. 
                  Read our <a href="/privacy-policy">Privacy Policy</a> for more information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribePage;
