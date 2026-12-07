import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Trophy, ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

const FloatingQuickActions = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHelpUrl = `https://wa.me/${SITE_CONFIG.cphumas2}?text=${encodeURIComponent(
    `Assalamu'alaikum Panitia ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}, saya ingin bertanya informasi lomba.`
  )}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-white/95 backdrop-blur-md border border-wk-pink/30 shadow-xl rounded-full p-1.5"
          aria-label="Aksi Cepat Pengunjung"
        >
          <a
            href="#categories"
            className="inline-flex items-center gap-1.5 bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-bold text-xs px-3.5 py-2 rounded-full transition-colors"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Daftar Lomba</span>
          </a>

          <a
            href={waHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2 rounded-full transition-colors"
            title="Tanya Panitia via WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tanya Panitia</span>
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-8 h-8 rounded-full bg-wk-pink/15 hover:bg-wk-pink/30 text-wk-magenta flex items-center justify-center transition-colors"
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingQuickActions;
