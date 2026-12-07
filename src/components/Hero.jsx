import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

// ============================================================
// TARGET: Tanggal mulai festival (WIB = UTC+7)
// Ubah tanggal ini sesuai tanggal resmi festival
// ============================================================
const FESTIVAL_START = new Date('2027-01-20T00:00:00+07:00');
const FESTIVAL_END = new Date('2027-01-24T23:59:59+07:00');

function useCountdown(targetDate) {
  const calculateTimeLeft = () => {
    const diff = targetDate - Date.now();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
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
      animate={{ rotateX: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-wk-pink to-wk-magenta shadow-[0_8px_20px_rgba(223,115,149,0.35)] backdrop-blur-sm border border-white/30 rounded-xl flex items-center justify-center"
    >
      <span className="text-3xl md:text-4xl font-black text-wk-timerYellow tabular-nums leading-none drop-shadow-sm">
        {String(value).padStart(2, '0')}
      </span>
    </motion.div>
    <span className="text-[10px] md:text-xs text-wk-plum font-bold uppercase tracking-widest mt-1.5">
      {label}
    </span>
  </div>
);

// Pemisah titik dua
const Separator = () => (
  <span className="text-wk-magenta text-2xl font-black self-start mt-3 md:mt-4 select-none">:</span>
);

const Hero = () => {
  const timeLeft = useCountdown(FESTIVAL_START);
  const now = Date.now();
  const isFestivalOngoing = now >= FESTIVAL_START && now <= FESTIVAL_END;
  const isFestivalFinished = now > FESTIVAL_END;

  const handleRegister = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  // const handleBuy = () => {
  //   document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' });
  // };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url(${process.env.PUBLIC_URL + '/img/background.jpeg'})`,
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center will-change-transform">

        {/* Badge tanggal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center mb-6"
        >

          {/* Unit Identity Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-wk-pink/30 shadow-xs mb-5">
            <span className="w-2 h-2 rounded-full bg-wk-pink"></span>
            <span className="text-xs sm:text-sm font-semibold text-wk-plum">Portal Resmi • SMPIT Darul Qur-an Mulia Putri</span>
          </div>
        </motion.div>

        {/* Judul festival */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold from-wk-textgelap to-wk-red bg-gradient-to-r leading-[1.1] bg-clip-text text-transparent mb-6 drop-shadow-lg tracking-tight"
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
          <p className="font-sans italic font-semibold text-xl sm:text-2xl lg:text-3xl text-wk-magenta mb-6">
            {SITE_CONFIG.tagline}
          </p>
        </motion.div>

        {/* Deskripsi */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-sm sm:text-lg text-wk-charcoal leading-relaxed mb-8 bg-white/60 backdrop-blur-[2px] rounded-2xl p-4 sm:p-5 border border-white/80 shadow-xs"
        >
          Event akbar 4 hari (<strong className="text-wk-plum">{SITE_CONFIG.dates}</strong>)! Kompetisi eksternal tingkat <strong className="text-wk-plum">SD/MI</strong> dan <strong className="text-wk-plum">SMP/MTs Putri</strong> dilaksanakan di Pesantren Terpadu Darul Qur-an Mulia Putri, Gunung Sindur, Bogor.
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
              <div className="flex items-center gap-1.5 text-wk-magenta mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Festival dimulai dalam
                </span>
              </div>
              <div className="flex items-end gap-2 md:gap-3">
                <CountdownBox value={timeLeft.days} label="Hari" />
                <Separator />
                <CountdownBox value={timeLeft.hours} label="Jam" />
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
          className="flex flex-col sm:flex-row justify-center items-center gap-3.5 max-w-md sm:max-w-xl mx-auto"
        >
          <Button
            size="lg"
            onClick={handleRegister}
            className="w-full sm:w-auto flex-1 inline-flex justify-center items-center gap-2.5 bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-bold text-base sm:text-lg px-8 py-6 rounded-full shadow-[0_8px_22px_rgba(221,241,74,0.5)] hover:shadow-[0_10px_28px_rgba(221,241,74,0.65)] transition-all"
          >
            Daftar Lomba
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            onClick={() => window.open('https://drive.google.com/drive/folders/16xIy7iSK98l6ZCyPVlHjn08_Ial-mbWJ?usp=sharing', '_blank')}
            variant="outline"
            className="w-full sm:w-auto flex-1 inline-flex justify-center items-center gap-2 bg-white/85 hover:bg-wk-pink/10 border-2 border-wk-pink text-wk-magenta font-semibold text-base sm:text-lg px-8 py-6 rounded-full shadow-xs transition-all cursor-pointer"
          >
            Lihat Semua Juknis
          </Button>
        </motion.div>

        {/* Statistik */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-14"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-3xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm border border-wk-pink/20 rounded-2xl px-4 py-4 shadow-xs text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-wk-magenta">1500+</p>
              <p className="text-xs sm:text-sm font-semibold text-wk-plum mt-0.5">Audiences</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-wk-pink/20 rounded-2xl px-4 py-4 shadow-xs text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-wk-magenta">60+</p>
              <p className="text-xs sm:text-sm font-semibold text-wk-plum mt-0.5">Sekolah Terdaftar</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-wk-pink/20 rounded-2xl px-4 py-4 shadow-xs text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-wk-magenta">10 Lomba</p>
              <p className="text-xs sm:text-sm font-semibold text-wk-plum mt-0.5">SD &amp; SMP Eksternal</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-wk-pink/20 rounded-2xl px-4 py-4 shadow-xs text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-wk-magenta">4 Hari</p>
              <p className="text-xs sm:text-sm font-semibold text-wk-plum mt-0.5">{SITE_CONFIG.dates}</p>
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
