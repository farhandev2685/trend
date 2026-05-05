import React, { useEffect } from 'react';
import styles from './AboutPage.module.css';

const AboutPage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={styles.aboutPage}>
      <div className={styles.aboutContainer}>
        <div className={styles.aboutContent}>
          <h1 className={styles.pageTitle}>About Us</h1>
          
          <div className={styles.contentCard}>
            <div className={styles.prose}>
              <p>
                Performist Pte Ltd is an Adtech company registered in Singapore focused on the monetisation of apps and websites.
              </p>
              
              <p>
                We operate a portfolio of digital properties, including RecipesLiving, DubaiSpaces, TrendBrewers, and Micro Munch, delivering engaging content to global audiences.
              </p>
              
              <p>
                Trendbrewers.com: A digital Publication curating trending news, pop culture, technology, and lifestyle stories shaping conversations worldwide.
              </p>
              
              <div className={styles.contactSection}>
                <h2>Contact Us</h2>
                <div className="space-y-2">
                  <p className={styles.contactLabel}>Company Address:</p>
                  <p>138 Robinson Road, #24-01, Oxley Tower, Singapore 068906</p>
                  
                  <p className={styles.contactLabel}>Contact:</p>
                  <p>
                    <a href="mailto:partners@performist.net" className={styles.contactEmail}>
                      partners@performist.net
                    </a> | 
                    <a href="mailto:contact@performist.net" className={styles.contactEmail}>
                      contact@performist.net
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
