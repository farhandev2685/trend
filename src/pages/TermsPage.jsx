import React, { useEffect } from 'react';
import styles from './TermsPage.module.css';

const TermsPage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={styles.termsPage}>
      <div className={styles.termsContainer}>
        <div className={styles.termsContent}>
          <h1 className={styles.pageTitle}>Terms and Conditions</h1>
          
          <div className={styles.contentCard}>
            <div className={styles.prose}>
              <p className={styles.lastUpdated}>
                <strong>Last Updated:</strong> 29-09-2025
              </p>
              
              <p>
                Welcome to TrendBrewers ("we," "our," "us"). These Terms & Conditions ("Terms") govern your use of 
                 <a href="https://trendbrewers.com">https://trendbrewers.com</a> (the "Website"), which is owned and operated by 
                Performist Pte Ltd, a company registered in Singapore. By accessing or using our Website, you agree to these Terms. 
                If you do not agree, please discontinue use immediately.
              </p>
              
              <h2>1. Use of Website</h2>
              <ul>
                <li>You agree to use the Website for lawful purposes only.</li>
                <li>You must not engage in activities that disrupt or interfere with the Website's functionality.</li>
                <li>Content on the Website is provided for general informational and entertainment purposes only.</li>
              </ul>
              
              <h2>2. Intellectual Property</h2>
              <ul>
                <li>All original content on this Website, including text, graphics, logos, and design elements, is the property of Performist Pte Ltd or its licensors.</li>
                <li>Certain images or media displayed on the Website may be sourced from the open web. We do not claim ownership of such content, and all rights remain with the original creators. Where possible, credit is given to the source. If you believe your work has been used without attribution or authorization, contact us at <a href="mailto:partners@performist.net">partners@performist.net</a> or <a href="mailto:contact@performist.net">contact@performist.net</a>, and we will act promptly.</li>
                <li>You may not reproduce, modify, distribute, or exploit Website content without written permission, unless expressly stated as free-to-use.</li>
              </ul>
              
              <h2>3. Third-Party Links</h2>
              <p>Our Website may include links to third-party websites. We are not responsible for their content, privacy practices, or reliability.</p>
              
              <h2>4. Limitation of Liability</h2>
              <p>We are not liable for any direct, indirect, incidental, or consequential damages from use of the Website. We do not guarantee uninterrupted, error-free, or virus-free use.</p>
              
              <h2>5. Indemnity</h2>
              <p>You agree to indemnify and hold harmless Performist Pte Ltd from any claims, damages, or expenses arising from your misuse of the Website or breach of these Terms.</p>
              
              <h2>6. Changes to Terms</h2>
              <p>We reserve the right to update or modify these Terms at any time. Updates are effective immediately upon posting. Continued use indicates acceptance.</p>
              
              <h2>7. Governing Law</h2>
              <p>These Terms are governed by Singapore law. Disputes are subject to the exclusive jurisdiction of Singapore courts.</p>
              
              <h2>8. Contact Us</h2>
              <p>
                <a href="mailto:partners@performist.net">partners@performist.net</a> | <a href="mailto:contact@performist.net">contact@performist.net</a>
                <br /><br />
                138 Robinson Road, #24-01, Oxley Tower, Singapore 068906
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
