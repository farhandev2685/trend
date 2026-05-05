import React, { useState, useEffect } from 'react';
import styles from './CookieConsent.module.css';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [cookieChoices, setCookieChoices] = useState({
    necessary: true,
    analytics: true,
    advertising: false
  });

  useEffect(() => {
    const hasConsent = localStorage.getItem('cookieConsent');
    if (!hasConsent) {
      setTimeout(() => setShowBanner(true), 300);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      advertising: true
    };
    saveCookieChoices(allAccepted);
    setShowBanner(false);
  };

  const handleRejectNonEssential = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      advertising: false
    };
    saveCookieChoices(onlyNecessary);
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    saveCookieChoices(cookieChoices);
    setShowPreferences(false);
    setShowBanner(false);
  };

  const saveCookieChoices = (choices) => {
    localStorage.setItem('cookieConsent', JSON.stringify(choices));
    localStorage.setItem('cookieConsentTimestamp', Date.now().toString());
    
    Object.keys(choices).forEach(type => {
      localStorage.setItem(`silktideCookieChoice_${type}`, choices[type] ? 'true' : 'false');
    });
  };

  const toggleCookieType = (type) => {
    if (type === 'necessary') return;
    setCookieChoices(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Backdrop */}
      {showPreferences && (
        <div 
          className={styles.backdrop}
          onClick={() => setShowPreferences(false)}
        />
      )}

      {/* Wrapper */}
      <div className={styles.wrapper}>
        {/* Banner */}
        {!showPreferences && (
          <div className={styles.banner}>
            <p className={styles.description}>
              We use cookies on our site to enhance your user experience, provide personalized content, and analyze our traffic.{' '}
              <a href="/cookie-policy" className={styles.link}>Cookie Policy.</a>
            </p>

            <div className={styles.actions}>
              <button 
                onClick={handleAcceptAll}
                className={`${styles.button} ${styles.buttonPrimary}`}
                aria-label="Accept all cookies"
              >
                Accept all
              </button>
              <button 
                onClick={handleRejectNonEssential}
                className={`${styles.button} ${styles.buttonPrimary}`}
                aria-label="Reject non-essential cookies"
              >
                Reject non-essential
              </button>
              <div className={styles.actionsRow}>
                <button 
                  onClick={() => setShowPreferences(true)}
                  className={styles.preferencesButton}
                  aria-label="Toggle preferences"
                >
                  <span>Preferences</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Preferences Modal */}
        {showPreferences && (
          <div className={styles.modal}>
            <header className={styles.modalHeader}>
              <h1 className={styles.modalTitle}>Customize your cookie preferences</h1>
              <button 
                onClick={() => setShowPreferences(false)}
                className={styles.modalClose}
                aria-label="Close preferences"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </header>

            <section className={styles.modalContent}>
              <p className={styles.modalDescription}>
                We respect your right to privacy. You can choose not to allow some types of cookies. Your cookie preferences will apply across our website.
              </p>

              {/* Necessary Cookies */}
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>Necessary</legend>
                <div className={styles.cookieTypeContent}>
                  <div>
                    <p className={styles.cookieDescription}>
                      These cookies are necessary for the website to function properly and cannot be switched off. They help with things like logging in and setting your privacy preferences.
                    </p>
                  </div>
                  <label className={styles.switch}>
                    <input 
                      type="checkbox" 
                      checked={true}
                      disabled
                      aria-label="Necessary cookies (always on)"
                    />
                    <span className={styles.switchPill} aria-hidden="true"></span>
                    <span className={styles.switchDot} aria-hidden="true"></span>
                    <span className={styles.switchOff} aria-hidden="true">Off</span>
                    <span className={styles.switchOn} aria-hidden="true">On</span>
                  </label>
                </div>
              </fieldset>

              {/* Analytics Cookies */}
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>Analytics</legend>
                <div className={styles.cookieTypeContent}>
                  <div>
                    <p className={styles.cookieDescription}>
                      These cookies help us improve the site by tracking which pages are most popular and how visitors move around the site.
                    </p>
                  </div>
                  <label className={styles.switch}>
                    <input 
                      type="checkbox" 
                      checked={cookieChoices.analytics}
                      onChange={() => toggleCookieType('analytics')}
                      aria-label="Analytics cookies"
                    />
                    <span className={styles.switchPill} aria-hidden="true"></span>
                    <span className={styles.switchDot} aria-hidden="true"></span>
                    <span className={styles.switchOff} aria-hidden="true">Off</span>
                    <span className={styles.switchOn} aria-hidden="true">On</span>
                  </label>
                </div>
              </fieldset>

              {/* Advertising Cookies */}
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>Advertising</legend>
                <div className={styles.cookieTypeContent}>
                  <div>
                    <p className={styles.cookieDescription}>
                      These cookies provide extra features and personalization to improve your experience. They may be set by us or by partners whose services we use.
                    </p>
                  </div>
                  <label className={styles.switch}>
                    <input 
                      type="checkbox" 
                      checked={cookieChoices.advertising}
                      onChange={() => toggleCookieType('advertising')}
                      aria-label="Advertising cookies"
                    />
                    <span className={styles.switchPill} aria-hidden="true"></span>
                    <span className={styles.switchDot} aria-hidden="true"></span>
                    <span className={styles.switchOff} aria-hidden="true">Off</span>
                    <span className={styles.switchOn} aria-hidden="true">On</span>
                  </label>
                </div>
              </fieldset>
            </section>

            <footer className={styles.modalFooter}>
              <button 
                onClick={handleSavePreferences}
                className={`${styles.button} ${styles.buttonPrimary}`}
                aria-label="Accept all cookies"
              >
                Accept all
              </button>
              <button 
                onClick={handleRejectNonEssential}
                className={`${styles.button} ${styles.buttonPrimary}`}
                aria-label="Reject non-essential cookies"
              >
                Reject non-essential
              </button>
            </footer>
          </div>
        )}
      </div>
    </>
  );
};

export default CookieConsent;
