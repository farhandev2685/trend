import React from 'react';
import styles from './CookiePolicyPage.module.css';

const CookiePolicyPage = () => {
  return (
    <div className={styles.cookiePolicyPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Cookie Policy</h1>
        <div className={styles.content}>
          <div className={styles.introduction}>
            <p className={styles.text}>
              This Cookie Policy explains what cookies are, how we use them, and your choices regarding their use on the website <a href="https://trendbrewers.com" className={styles.link}>trendbrewers.com</a>, which is owned and operated by Performist Pte Ltd (Singapore).
            </p>
          </div>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>1. What are Cookies?</h2>
            <p className={styles.text}>
              Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide reporting information.
            </p>
            <p className={styles.text}>Cookies can be classified into:</p>
            <ul className={styles.list}>
              <li className={styles.listItem}><strong>Session Cookies:</strong> These are temporary and are erased when you close your browser.</li>
              <li className={styles.listItem}><strong>Persistent Cookies:</strong> These stay on your device until they expire or until you manually delete them.</li>
            </ul>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>2. How We Use Cookies</h2>
            <p className={styles.text}>We use cookies for the following purposes:</p>
            <ul className={styles.list}>
              <li className={styles.listItem}><strong>Essential Cookies:</strong> These cookies are necessary for the website to function properly and cannot be switched off.</li>
              <li className={styles.listItem}><strong>Analytics Cookies:</strong> These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</li>
              <li className={styles.listItem}><strong>Advertising Cookies:</strong> These cookies are used to deliver advertisements that are relevant to you and your interests.</li>
            </ul>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>3. Your Choices and Managing Cookies</h2>
            <p className={styles.text}>
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences through:
            </p>
            <ul className={styles.list}>
              <li className={styles.listItem}><strong>Browser Controls:</strong> Most web browsers allow you to manage your cookie preferences through their settings.</li>
              <li className={styles.listItem}><strong>Our Cookie Banner:</strong> You can set your preferences through our cookie consent banner when you first visit our site.</li>
            </ul>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>4. Third-Party Cookies</h2>
            <p className={styles.text}>
              Some cookies may be placed by third-party service providers that appear on our pages. These third-party cookies enable third-party features or functionality to be provided on or through our website.
            </p>
            <p className={styles.text}>
              We use third-party advertising services to support our content. These providers use cookies for advertising purposes, including showing you ads based on your visits to this and other websites.
            </p>
            <p className={styles.text}>
              Our advertising partners include, but may not be limited to, Google and Criteo. There may be other similar advertising providers in the future.
            </p>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>5. Cookie Duration</h2>
            <p className={styles.text}>The duration of cookies varies depending on the type:</p>
            <ul className={styles.list}>
              <li className={styles.listItem}><strong>Session Cookies:</strong> Last until you close your browser</li>
              <li className={styles.listItem}><strong>Persistent Cookies:</strong> Typically last between 30 days to 2 years</li>
            </ul>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>6. Your Rights</h2>
            <p className={styles.text}>You have the following rights regarding cookies:</p>
            <ul className={styles.list}>
              <li className={styles.listItem}><strong>Accept or Reject:</strong> You can choose to accept or reject non-essential cookies</li>
              <li className={styles.listItem}><strong>Withdraw Consent:</strong> You can withdraw your consent at any time</li>
              <li className={styles.listItem}><strong>Access Information:</strong> You can request information about cookies we use</li>
            </ul>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>7. Changes to This Policy</h2>
            <p className={styles.text}>
              We may update this Cookie Policy from time to time to reflect changes in our use of cookies or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated revision date.
            </p>
          </section>
          
          <section className={styles.section}>
            <h2 className={styles.heading}>8. Contact Us</h2>
            <p className={styles.text}>
              If you have any questions about this Cookie Policy, please contact us at:
            </p>
            <p className={styles.text}>
              <strong>Email:</strong> privacy@trendbrewers.com<br />
              <strong>Website:</strong> <a href="https://trendbrewers.com" className={styles.link}>trendbrewers.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;
