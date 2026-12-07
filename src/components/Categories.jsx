import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, ScrollText, Brain, PersonStanding, Paintbrush,
  Users, Volleyball, ChevronLeft, ChevronRight, Trophy, Group, UserRoundPlus,
  Share2, Copy, Check
} from 'lucide-react';
import CategoryCard from './CategoryCard';
import { SITE_CONFIG } from '../config/siteConfig';

const Categories = () => {
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // ── Swipe / drag state
  const dragStartX = useRef(null);
  const isDragging = useRef(false);

  // ── Daftar Resmi Kompetisi Wonderkind Festival
  const rawCategories = [
    {
      id: 'mewarnai',
      name: 'Mewarnai',
      icon: Paintbrush,
      description: 'Lomba mewarnai tingkat SD/MI untuk mengasah kreativitas estetika, komposisi warna, dan imajinasi seni anak bangsa.',
      participants: 'Siswa Individu SD/MI',
      level: 'SD',
      fee: 'Rp55.000 / peserta',
      color: 'from-wk-red to-pink-500',
      mascot: '/img/maskot/mewarnai.png',
      bookUrl: 'https://drive.google.com/file/d/1p6Yjj3PJVxvqaGOv9g9d1iV52cf4gI10',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Mewarnai* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'mhq',
      name: 'MHQ',
      icon: BookOpen,
      description: 'Musabaqah Hifdzil Qur-an tingkat SD untuk mencetak generasi penghafal Al-Qur-an yang berkarakter rabbani.',
      participants: 'Siswa Individu SD/MI',
      level: 'SD',
      fee: 'Rp75.000 / peserta',
      color: 'from-amber-500 to-yellow-500',
      mascot: '/img/maskot/mhq.png',
      bookUrl: 'https://drive.google.com/file/d/1MNKmi9QNF5k1ZGYfc4mKsW5Tj0Co9Ilm',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba MHQ* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'dongeng',
      name: 'Dongeng',
      icon: ScrollText,
      description: 'Kompetisi menceritakan cerita rakyat nusantara untuk siswa SD, melestarikan kekayaan budaya dan nilai moral bangsa.',
      participants: 'Siswa Individu SD/MI',
      level: 'SD',
      fee: 'Rp75.000 / peserta',
      color: 'from-fuchsia-500 to-indigo-500',
      mascot: '/img/maskot/dongeng.png',
      bookUrl: 'https://drive.google.com/file/d/1vLv_khEquEWS-FYHPf3-GgpYl0yjVn-o/',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Dongeng* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'lccu',
      name: 'LCCU',
      icon: Brain,
      description: 'Lomba Cerdas Cermat Umum & Sains untuk siswa SD, melatih kecepatan berpikir analitis, wawasan umum, dan kerjasama regu.',
      participants: 'Tim SD/MI',
      level: 'SD',
      fee: 'Rp150.000 / tim',
      color: 'from-rose-500 to-purple-600',
      mascot: '/img/maskot/lccu.png',
      bookUrl: 'https://drive.google.com/file/d/1cFJ0G9MOUFvpoepUTO2Iv23Pos8dCAYw',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba LCCU* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'pantonim',
      name: 'Pantonim',
      icon: Users,
      description: 'Kompetisi ekspresi teatrikal non-verbal siswa SD dengan gestur imajinatif dan pesan edukatif inspiratif.',
      participants: 'Tim Siswa SD/MI',
      level: 'SD',
      fee: 'Rp100.000 / tim',
      color: 'from-wk-darkRed to-purple-900',
      mascot: '/img/maskot/pantonim.png',
      bookUrl: 'https://drive.google.com/file/d/1xTaC0mQ08FbKP3wk6tZjPfUA1xKbLTUs',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Pantonim* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'tari-tradisional-sd',
      name: 'Tari Tradisional SD',
      icon: PersonStanding,
      description: 'Kompetisi tari tradisional untuk siswa SD, menampilkan keindahan budaya nusantara melalui gerak dan ekspresi artistik.',
      participants: 'Tim SD/MI',
      level: 'SD',
      fee: 'Rp150.000 / tim',
      color: 'from-wk-gold to-wk-orange',
      mascot: '/img/maskot/tari-tradisional.png',
      bookUrl: 'https://drive.google.com/file/d/1Z9gv8DjgW5TQgkCjDPsRnNKI0OVYXWre',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Tari Tradisional SD* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'basket',
      name: 'Basket',
      icon: Volleyball,
      description: 'Kompetisi bola basket untuk siswa SMP, mengasah keterampilan dribbling, passing, shooting, dan strategi tim dalam permainan yang kompetitif.',
      participants: 'Tim SMP',
      level: 'SMP',
      fee: 'Rp350.000 / tim',
      color: 'from-wk-gold to-wk-orange',
      mascot: '/img/maskot/basket.png',
      bookUrl: 'https://drive.google.com/file/d/16Vc8WqFmj2tSOaPAHnrpl3r8cElp2_X-',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Basket* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'paskibra',
      name: 'Paskibra',
      icon: Group,
      description: 'Kompetisi Paskibra untuk siswa SMP, menampilkan formasi baris-berbaris, disiplin, dan koordinasi tim.',
      participants: 'Tim SMP',
      level: 'SMP',
      fee: 'Rp370.000 / tim',
      color: 'from-wk-gold to-wk-orange',
      mascot: '/img/maskot/paskibra.png',
      bookUrl: 'https://drive.google.com/file/d/1dIqUWmnSHjBtk15ZrFv38F9tbGAi6fBG',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Paskibra* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'tari-tradisional-smp',
      name: 'Tari Tradisional SMP/MTs',
      icon: PersonStanding,
      description: 'Kompetisi tari tradisional untuk siswa SMP/MTs, menampilkan keindahan budaya nusantara melalui gerak dan ekspresi artistik.',
      participants: 'Tim SMP/MTs',
      level: 'SMP',
      fee: 'Rp200.000 / tim',
      color: 'from-wk-gold to-wk-orange',
      mascot: '/img/maskot/tari-tradisional.png',
      bookUrl: 'https://drive.google.com/file/d/1hga9gchR2XjdmnK9AddIDTRZrC7FaJfc',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Tari Tradisional SMP/MTs* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    },
    {
      id: 'pramuka',
      name: 'Pramuka',
      icon: UserRoundPlus,
      description: 'Kompetisi Pramuka untuk siswa SMP, menampilkan keterampilan kepramukaan, kepemimpinan, dan kerjasama tim dalam berbagai tantangan lapangan.',
      participants: 'Tim SMP',
      level: 'SMP',
      fee: 'Rp280.000 / tim',
      color: 'from-wk-gold to-wk-orange',
      mascot: '/img/maskot/pramuka.png',
      bookUrl: 'https://drive.google.com/file/d/1Ms6GJhqDsNrbDFZojYZGSXJKUf729l2c',
      formUrl: `https://wa.me/${SITE_CONFIG.cplomba1}?text=${encodeURIComponent(`Halo kak Nova, saya ingin mendaftar *lomba Pramuka* di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}. Mohon informasi lebih lanjut. Terima kasih!`)}`
    }
  ];

  const filteredCategories = rawCategories.filter((cat) => {
    if (selectedLevel === 'ALL') return true;
    if (selectedLevel === 'SD') return cat.level === 'SD' || cat.level === 'ALL';
    if (selectedLevel === 'SMP') return cat.level === 'SMP' || cat.level === 'ALL';
    return true;
  });

  // Reset ke 0 saat filter berubah
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedLevel]);

  const total = filteredCategories.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  // ── Touch swipe handler khusus perangkat sentuh (HP/Tablet/iPad)
  // Menggunakan touch events murni dengan touch-action: pan-y agar scroll vertikal lancar
  const handleTouchStart = (e) => {
    dragStartX.current = e.touches[0].clientX;
    isDragging.current = true;
  };

  const handleTouchEnd = (e) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const diff = dragStartX.current - endX;
    // Ambang batas swipe 45px
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    dragStartX.current = null;
    isDragging.current = false;
  };

  const handleTouchCancel = () => {
    dragStartX.current = null;
    isDragging.current = false;
  };

  return (
    <section id="categories" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-wk-gold/20 text-wk-darkRed px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Trophy className="w-4 h-4 text-wk-red" /> Wonder Competition
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-wk-plum mb-4 tracking-tight">
            Cabang Lomba
          </h2>

          <p className="text-base md:text-lg text-wk-muted max-w-3xl mx-auto leading-relaxed">
            Filter cabang lomba berdasarkan tingkat SD/MI dan SMP/MTs.
            Geser kartu ke samping untuk melihat rincian biaya, kuota peserta, juknis, dan pendaftaran lomba.
          </p>

          {/* Segmented Control Filter */}
          <div className="inline-flex p-1.5 mt-8 bg-gray-100/90 backdrop-blur-md rounded-2xl border border-gray-200/80 shadow-inner">
            <button
              onClick={() => setSelectedLevel('ALL')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 ${selectedLevel === 'ALL'
                ? 'bg-wk-red text-white shadow-md scale-102'
                : 'text-gray-600 hover:text-wk-darkRed hover:bg-white/60'
                }`}
            >
              Semua Lomba ({rawCategories.length})
            </button>

            <button
              onClick={() => setSelectedLevel('SD')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 ${selectedLevel === 'SD'
                ? 'bg-wk-red text-white shadow-md scale-102'
                : 'text-gray-600 hover:text-wk-darkRed hover:bg-white/60'
                }`}
            >
              Tingkat SD / MI ({rawCategories.filter(c => c.level === 'SD' || c.level === 'ALL').length})
            </button>

            <button
              onClick={() => setSelectedLevel('SMP')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 ${selectedLevel === 'SMP'
                ? 'bg-wk-red text-white shadow-md scale-102'
                : 'text-gray-600 hover:text-wk-darkRed hover:bg-white/60'
                }`}
            >
              Tingkat SMP / MTs ({rawCategories.filter(c => c.level === 'SMP' || c.level === 'ALL').length})
            </button>
          </div>
        </motion.div>

        {/* ====================================================================
            CAROUSEL — Pure CSS Transform (No AnimatePresence mount/unmount)
            Semua kartu tetap di-render, hanya posisi yang berubah via translateX.
            Ini mencegah flicker/kedipan di mobile karena tidak ada unmount/mount.
            ==================================================================== */}
        <div className="relative w-full py-6 md:py-10 select-none">

          {/* Navigasi Panah Kiri */}
          <button
            onClick={handlePrev}
            aria-label="Kompetisi Sebelumnya"
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/95 hover:bg-wk-red text-wk-darkRed hover:text-white shadow-xl hover:shadow-2xl border border-gray-200 flex items-center justify-center transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Navigasi Panah Kanan */}
          <button
            onClick={handleNext}
            aria-label="Kompetisi Selanjutnya"
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/95 hover:bg-wk-red text-wk-darkRed hover:text-white shadow-xl hover:shadow-2xl border border-gray-200 flex items-center justify-center transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Stage: Card Carousel dengan posisi tepat di tengah-tengah section & overflow-visible */}
          <div
            className="relative min-h-[620px] md:min-h-[580px] w-full flex items-center justify-center overflow-visible"
            style={{ perspective: '1200px', touchAction: 'pan-y' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          >
            {filteredCategories.map((cat, idx) => {
              const offset = idx - activeIndex;
              // Tangani wrap-around untuk kartu sebelum/sesudah batas
              let visualOffset = offset;
              if (offset < -1 && idx === 0 && activeIndex === total - 1) visualOffset = 1;
              else if (offset > 1 && idx === total - 1 && activeIndex === 0) visualOffset = -1;

              const isActive = visualOffset === 0;
              const isLeft = visualOffset === -1;
              const isRight = visualOffset === 1;

              // Kartu jauh: tetap di-render tapi tidak terlihat (opacity 0, pointer-events none)
              const isVisible = isActive || isLeft || isRight;

              const translateX = isActive ? '0%' : isLeft ? '-55%' : isRight ? '55%' : (visualOffset < 0 ? '-110%' : '110%');
              const scale = isActive ? 1 : isVisible ? 0.86 : 0.75;
              const opacity = isActive ? 1 : isLeft || isRight ? 0.65 : 0;
              const rotateY = isLeft ? 16 : isRight ? -16 : 0;
              const zIdx = isActive ? 30 : isVisible ? 20 : 10;

              return (
                <div
                  key={cat.id}
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: zIdx,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                >
                  <div
                    onClick={() => { if (!isActive && isVisible) setActiveIndex(idx); }}
                    style={{
                      transform: `translateX(${translateX}) scale(${scale}) rotateY(${rotateY}deg)`,
                      opacity,
                      transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease',
                      transformStyle: 'preserve-3d',
                      willChange: 'transform, opacity',
                      cursor: isActive ? 'default' : (isVisible ? 'pointer' : 'default'),
                    }}
                    className="w-full max-w-sm md:max-w-md px-2"
                  >
                    <CategoryCard category={cat} isActive={isActive} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Indikator Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {filteredCategories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`Ke kartu nomor ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${activeIndex === i
                  ? 'w-8 h-2.5 bg-wk-red shadow-sm'
                  : 'w-2.5 h-2.5 bg-gray-300 hover:bg-wk-orange/60'
                  }`}
              />
            ))}
          </div>

          <div className="text-center text-xs text-gray-500 mt-2 font-mono">
            {activeIndex + 1} dari {total} cabang lomba • Geser kartu atau gunakan tombol panah
          </div>

          {/* Share Bar untuk memperluas jangkauan ke grup sekolah / wali murid */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 bg-white/85 backdrop-blur-sm border border-wk-pink/25 rounded-2xl px-5 py-3.5 max-w-xl mx-auto shadow-xs">
            <span className="text-xs font-semibold text-wk-plum text-center sm:text-left">
              Ajak sekolah atau temanmu ikut lomba:
            </span>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Yuk ikut lomba di ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition} (${SITE_CONFIG.dates}) di ${SITE_CONFIG.schoolName}! Info lomba SD & SMP, juknis, dan jadwal lengkap cek di: ${typeof window !== 'undefined' ? window.location.origin + '#categories' : ''}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-full transition-colors shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                Bagikan ke WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  const shareUrl = `${window.location.origin}${window.location.pathname}#categories`;
                  navigator.clipboard?.writeText(shareUrl);
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-wk-pink/10 border border-wk-pink/40 text-wk-magenta text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedLink ? 'Link Tersalin!' : 'Salin Link'}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Categories;
