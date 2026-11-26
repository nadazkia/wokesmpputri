import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight, Sparkles, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import useParallax from '../hooks/useParallax';

// ============================================================
// TARGET: Tanggal mulai festival (WIB = UTC+7)
// Ubah tanggal ini sesuai tanggal resmi festival
// ============================================================
const FESTIVAL_START = new Date('2027-01-20T00:00:00+07:00');
const FESTIVAL_END   = new Date('2027-01-24T23:59:59+07:00');

function useCountdown(targetDate) {
  const calculateTimeLeft = () => {
    const diff = targetDate - Date.now();
    if (diff <= 0) return null;
    return {
      days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return timeLeft;
}

// Satu kotak angka countdown
const CountdownBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <motion.div
      key={value} // re-animate setiap angka berubah
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0,   opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-16 h-16 md:w-20 md:h-20 bg-wk-darkRed/90 backdrop-blur-sm border border-wk-gold/40 rounded-xl flex items-center justify-center shadow-lg"
    >
      <span className="text-2xl md:text-3xl font-black text-wk-gold tabular-nums leading-none">
        {String(value).padStart(2, '0')}
      </span>
    </motion.div>
    <span className="text-[10px] md:text-xs text-wk-lightOrange/90 font-semibold uppercase tracking-widest mt-1.5">
      {label}
    </span>
  </div>
);

// Pemisah titik dua
const Separator = () => (
  <span className="text-wk-gold/70 text-2xl font-black self-start mt-3 md:mt-4 select-none">:</span>
);

const Hero = () => {
  const timeLeft = useCountdown(FESTIVAL_START);
  const now = Date.now();
  const isFestivalOngoing  = now >= FESTIVAL_START && now <= FESTIVAL_END;
  const isFestivalFinished = now > FESTIVAL_END;

  // Konten hero bergerak sedikit lebih lambat ke atas saat di-scroll → efek parallax konten
  const contentRef = useParallax(-0.15, 'y');

  const handleRegister = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBuy = () => {
    document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url(${process.env.PUBLIC_URL + '/img/background.jpeg'})`,
      }}
    >
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center will-change-transform">

        {/* Badge tanggal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="bg-wk-white/10 backdrop-blur-sm border border-wk-white/20 rounded-full px-6 py-2 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-wk-gold" />
            <span className="text-[#622d53] font-medium">{SITE_CONFIG.dates} • SMPIT Darul Qur-an Mulia</span>
          </div>
        </motion.div>

        {/* Judul festival */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold from-wk-textgelap to-wk-red bg-gradient-to-r bg-clip-text text-transparent mb-6 drop-shadow-lg"
        >
          {SITE_CONFIG.festivalName}
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <p className="text-xl md:text-3xl text-wk-lightOrange font-semibold italic tracking-wide">
            {SITE_CONFIG.tagline}
          </p>
        </motion.div>

        {/* Deskripsi */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-wk-textgelap/90 mb-10 max-w-3xl mx-auto"
        >
          Event akbar 4 hari ({SITE_CONFIG.dates})! Kompetisi tingkat SD dan SMP dilaksanakan khusus pada tanggal 21-22 Januari. Wonderkind Festival (WOKEFEST) Hadir dengan 10 lomba internal, 10 lomba eksternal, dan panggung inspirasi untuk umum.
        </motion.p>

        {/* ============================================================
            LIVE COUNTDOWN
            Tampil: hitung mundur → sedang berlangsung → telah selesai
            ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mb-10"
        >
          {isFestivalFinished ? (
            /* Festival sudah selesai */
            <div className="inline-flex items-center gap-2 bg-gray-100/80 backdrop-blur-sm border border-gray-200 rounded-2xl px-6 py-3">
              <span className="text-lg">🎉</span>
              <span className="text-gray-600 font-semibold text-sm md:text-base">
                Wonderkind Festival {SITE_CONFIG.edition} telah selesai. Sampai jumpa tahun depan!
              </span>
            </div>
          ) : isFestivalOngoing ? (
            /* Festival sedang berlangsung */
            <div className="inline-flex items-center gap-3 bg-wk-darkRed/90 backdrop-blur-sm border border-wk-gold/50 rounded-2xl px-6 py-3 shadow-xl">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"
              />
              <span className="text-wk-gold font-bold text-base md:text-lg tracking-wide">
                🎊 Festival Sedang Berlangsung!
              </span>
            </div>
          ) : timeLeft ? (
            /* Countdown aktif */
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-1.5 text-wk-darkRed/70 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Festival dimulai dalam
                </span>
              </div>
              <div className="flex items-end gap-2 md:gap-3">
                <CountdownBox value={timeLeft.days}    label="Hari" />
                <Separator />
                <CountdownBox value={timeLeft.hours}   label="Jam" />
                <Separator />
                <CountdownBox value={timeLeft.minutes} label="Menit" />
                <Separator />
                <CountdownBox value={timeLeft.seconds} label="Detik" />
              </div>
            </div>
          ) : null}
        </motion.div>

        {/* Tombol CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            onClick={handleRegister}
            className="bg-wk-gold hover:bg-wk-textgelap text-wk-darkRed hover:text-wk-white text-lg px-8 py-6 rounded-full font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 group"
          >
            Daftar Lomba
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            onClick={handleBuy}
            variant="outline"
            className="bg-transparent border-2 border-wk-red text-wk-red hover:bg-wk-white hover:text-wk-textgelap hover:border-wk-textgelap text-lg px-8 py-6 rounded-full font-semibold transition-all duration-300"
          >
            Beli Tiket Umum
          </Button>
        </motion.div>

        {/* Statistik */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20"
        >
          <div className="flex flex-wrap justify-center gap-8 text-wk-white">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#de5680]">1500+</p>
              <p className="text-wk-lightOrange">Audiences</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#de5680]">60+</p>
              <p className="text-wk-lightOrange">Sekolah Terdaftar</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#de5680]">4 Hari</p>
              <p className="text-wk-lightOrange">Full Event</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#de5680]">Open</p>
              <p className="text-wk-lightOrange">Tiket Umum</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fade bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-wk-white to-transparent" />
    </section>
  );
};

export default Hero;
