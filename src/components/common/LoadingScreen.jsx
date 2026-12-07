import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../config/siteConfig';

const LoadingScreen = ({ onSkip }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-wk-magenta via-wk-plum to-[#3f1d2c] text-white pointer-events-auto"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center">
        {/* Glow halo behind logo — pulse mengikuti ritme bounce */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          className="absolute w-44 h-44 rounded-full bg-wk-gold/30 blur-3xl pointer-events-none"
        />

        {/* Logo dengan efek memantul pelan (bounce) */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: [0.45, 0, 0.55, 1],
          }}
          className="relative z-10 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-6"
        >
          {/* Bayangan dinamis di bawah logo */}
          <motion.div
            animate={{ scaleX: [1, 0.6, 1], opacity: [0.35, 0.1, 0.35] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-3 rounded-full bg-black/40 blur-sm pointer-events-none"
          />
          <img
            src="/img/WOKE.png"
            alt="Wonderkind Festival Logo"
            className="w-full h-full object-contain filter drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </motion.div>

        {/* Festival Title & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center px-4"
        >
          <h1 className="text-xl md:text-2xl font-bold tracking-wider text-wk-gold font-display uppercase">
            {SITE_CONFIG.festivalName}
          </h1>
          <p className="text-xs md:text-sm text-white/85 tracking-widest mt-1">
            {SITE_CONFIG.tagline}
          </p>
        </motion.div>

        {/* Progress bar shimmer */}
        <div className="w-48 h-1 bg-white/15 rounded-full mt-8 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-gradient-to-r from-wk-red via-wk-gold to-wk-red rounded-full"
          />
        </div>
        <span className="text-[11px] text-white/70 mt-2 font-mono">Memuat Festival...</span>

        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="mt-5 text-xs text-white/75 hover:text-wk-gold underline underline-offset-4 transition-colors focus:outline-none"
          >
            Lewati &rarr;
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
