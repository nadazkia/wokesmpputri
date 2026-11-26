import { useEffect, useRef } from 'react';

/**
 * useParallax
 * Hook ringan untuk efek parallax berbasis scroll.
 * Menggunakan requestAnimationFrame & passive listener untuk performa 60fps.
 *
 * @param {number} speed  - Kecepatan parallax (0.1 = sangat lambat, 0.5 = sedang, 1 = ikut scroll)
 *                          Nilai negatif → bergerak ke atas saat scroll turun
 * @param {string} axis   - 'y' (default) atau 'x'
 * @returns {React.RefObject} - Pasang ke elemen yang akan parallax
 */
const useParallax = (speed = 0.3, axis = 'y') => {
  const ref = useRef(null);
  const rafId = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Preferensi reduced-motion — jangan aktifkan parallax
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const updateParallax = () => {
      if (!ref.current) return;
      const scrollY = window.scrollY;
      const offset = scrollY * speed;
      if (axis === 'y') {
        ref.current.style.transform = `translateY(${offset}px)`;
      } else {
        ref.current.style.transform = `translateX(${offset}px)`;
      }
      lastScrollY.current = scrollY;
    };

    const onScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax(); // set posisi awal

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [speed, axis]);

  return ref;
};

export default useParallax;
