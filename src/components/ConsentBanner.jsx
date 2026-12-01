import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  getStoredConsent,
  isGaConfigured,
  loadGoogleAnalytics,
  setStoredConsent,
} from '../utils/analytics';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isGaConfigured()) return;
    const saved = getStoredConsent();
    if (saved === 'granted') {
      loadGoogleAnalytics();
    } else if (saved === null) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleDecision = (decision) => {
    setStoredConsent(decision);
    setVisible(false);
    if (decision === 'granted') {
      loadGoogleAnalytics();
    }
  };

  return (
    <aside
      aria-label="Analytics Cookie Consent"
      className="fixed bottom-24 right-5 sm:right-6 z-40 max-w-sm rounded-2xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-graphite-900 p-4 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 shrink-0 text-accent-deep dark:text-accent-emerald mt-0.5" aria-hidden="true" />
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            This site uses privacy-conscious analytics (IP anonymized) only with your consent to understand portfolio traffic.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleDecision('granted')}
              className="rounded-lg bg-accent-deep dark:bg-accent-emerald px-3 py-1.5 text-xs font-semibold text-white dark:text-graphite-950"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleDecision('denied')}
              className="rounded-lg border border-slate-900/15 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
