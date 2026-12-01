import { motion } from 'framer-motion';
import { WHATSAPP_URL } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function WhatsAppFloatingButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8, ease: EASE_EDITORIAL }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group"
    >
      {/* Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-lg border border-slate-900/10 dark:border-white/15 bg-graphite-900 text-alabaster-50 px-3 py-1.5 text-xs font-medium shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200"
      >
        Let&apos;s Chat on WhatsApp
      </span>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Let's Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/30 hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald focus-visible:ring-offset-2 dark:focus-visible:ring-offset-graphite-950"
      >
        {/* Subtle Pulse Ring (paused automatically under prefers-reduced-motion by Tailwind/CSS) */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-pulse-subtle -z-10"
        />

        {/* Official-style WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.394L3.2 28.8l6.588-1.694A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.436a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-3.91 1.006 1.044-3.812-.254-.4a10.59 10.59 0 0 1-1.622-5.664c0-5.868 4.772-10.64 10.64-10.64 5.868 0 10.64 4.772 10.64 10.64s-4.772 10.58-10.742 10.58zm5.838-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.106-.508-.16-.722.16-.214.32-.828 1.04-1.016 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.596-1.9-1.782-2.22-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.722-1.74-.99-2.382-.26-.624-.524-.54-.722-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.576 1.148 3.1 1.308 3.314.16.214 2.26 3.45 5.476 4.838.764.33 1.36.528 1.826.676.768.244 1.466.21 2.018.128.616-.092 1.894-.774 2.162-1.522.268-.748.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
        </svg>
      </a>
    </motion.div>
  );
}
