import React, { useEffect } from 'react';
import styles from './PrivacyPolicyPage.module.css';

const PrivacyPolicyPage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={styles.privacyPolicyPage}>
      <div className={styles.privacyContainer}>
        <div className={styles.privacyContent}>
          <h1 className={styles.pageTitle}>Privacy Policy</h1>
          
          <div className={styles.contentCard}>
            <div className={styles.prose}>
              <p className={styles.lastUpdated}>
                <strong>Last Updated:</strong> 11-11-2025
              </p>
              
              <p>
                This Privacy Policy describes how Performist Pte Ltd ("we", "us", or "our"), the owner and operator of the website 
                 <a href="https://trendbrewers.com">trendbrewers.com</a> (the "Website"), collects, uses, and protects the limited personal data you provide. 
                Performist Pte Ltd is a company registered in Singapore, and this policy is designed to comply with Singapore's Personal Data Protection Act (PDPA).
              </p>
              
              <h2>1. Data We Collect</h2>
              <p>Because TrendBrewers is a simple content website without user accounts, we collect very limited personal data:</p>
              
              <h3>a. Email Address for Subscription</h3>
              <ul>
                <li><strong>What we collect:</strong> Your email address when you voluntarily sign up for our subscription service.</li>
                <li><strong>Purpose:</strong> To send you periodic updates, newsletters, and announcements regarding new content and publications on our Website.</li>
              </ul>
              
              <h3>b. Advertising and Cookies</h3>
              <ul>
                <li><strong>What we collect:</strong> Our advertising partners use cookies and similar tracking technologies, which may collect information about your browsing behavior (like the pages you visit and time spent on the site) and your device (like your IP address). We do not collect this data directly.</li>
                <li><strong>Purpose:</strong> The data collected by these third-party services is used for the sole purpose of personalized advertising and analytics.</li>
              </ul>
              <p>
                For more detailed information about how we use cookies, please see our <a href="/cookie-policy">Cookie Policy</a>.
              </p>
              
              <h2>2. Use of Your Personal Data</h2>
              <p>We use your collected personal data only for the following purposes:</p>
              <ul>
                <li>To deliver the service you requested: Sending you the updates and newsletters you subscribed to.</li>
                <li>To operate and improve the Website: Facilitating the services provided by third-party advertisers.</li>
              </ul>
              <p>
                We do not sell, rent, or trade your email address to other companies for their marketing purposes.
              </p>
              
              <h2>3. Third-Party Advertising Services</h2>
              <p>
                We use third-party advertising services to support our content. These providers use cookies for advertising purposes, including showing you ads based on your visits to this and other websites.
              </p>
              <p>
                Our advertising partners include, but may not be limited to, Google and Criteo. There may be other similar advertising providers in the future.
              </p>
              <p>
                You can usually manage your preferences for these advertising cookies through your web browser settings. For more information, visit our <a href="/cookie-policy">Cookie Policy</a>.
              </p>
              
              <h2>4. Withdrawal of Consent / Data Deletion</h2>
              <p>
                Under the PDPA, GDPR , CCPA you have the right to withdraw your consent for us to use your personal data.
              </p>
              
              <h3>How to Unsubscribe/Delete Your Data</h3>
              <p>
                If you wish to unsubscribe from our updates and have your email address deleted from our records, please send an email request to:<br />
                <a href="mailto:contact@performist.net">contact@performist.net</a><br />
                We will process your request and delete your email address as soon as reasonably possible.
              </p>
              
              <h2>5. Data Protection</h2>
              <p>
                We implement reasonable security arrangements to protect the personal data we hold (your email address) against unauthorised access, collection, use, disclosure, or similar risks. We retain your email address only for as long as it is necessary for the subscription purpose or for legal or business purposes.
              </p>
              
              <h2>6. Children's Privacy</h2>
              <p>
                Our Website is not intended for children under 13. We do not knowingly collect personal information from minors.
              </p>
              
              <h2>7. Updates to this Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this page periodically for the latest information on our privacy practices.
              </p>
              
              <h2>8. Contact Us</h2>
              <p>
                For privacy-related concerns, please contact:<br />
                <a href="mailto:contact@performist.net">contact@performist.net</a><br />
                138 Robinson Road, #24-01, Oxley Tower, Singapore 068906,
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
