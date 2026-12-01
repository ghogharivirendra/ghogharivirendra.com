/**
 * Privacy-conscious Google Analytics 4 placeholder.
 * Replace GA_MEASUREMENT_ID with your real Measurement ID (e.g., G-ABC123XYZ)
 * or pass VITE_GA_MEASUREMENT_ID at build time.
 * Script only injects after explicit user consent and only when a non-placeholder ID is configured.
 */

export const GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

const CONSENT_STORAGE_KEY = 'vg_analytics_consent';

export function isGaConfigured() {
  return Boolean(GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX');
}

export function getStoredConsent() {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function loadGoogleAnalytics() {
  if (typeof window === 'undefined' || !isGaConfigured()) return;
  if (document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    GA_MEASUREMENT_ID
  )}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
}
