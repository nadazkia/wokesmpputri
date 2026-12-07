import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
    { name: 'Beranda', href: '#hero', id: 'hero' },
    { name: 'Tentang', href: '#about', id: 'about' },
    { name: 'Lomba', href: '#categories', id: 'categories' },
    { name: 'Jadwal', href: '#schedule', id: 'schedule' },
    { name: 'Sponsor', href: '#sponsor', id: 'sponsor' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('hero');
    const { toggleCart, cartItems } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 50);

            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);

            // Tentukan section aktif berdasarkan posisi scroll
            let current = 'hero';
            for (const link of NAV_LINKS) {
                const el = document.getElementById(link.id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 140) {
                        current = link.id;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed w-full top-0 z-50 transition-all duration-300 ${
                scrolled ? 'bg-wk-white/95 backdrop-blur-md shadow-lg' : 'bg-wk-white/90 backdrop-blur-sm'
            }`}
        >
            {/* Scroll Progress Indicator */}
            <div
                aria-hidden="true"
                className="h-0.5 bg-gradient-to-r from-wk-pink via-wk-lime to-wk-magenta transition-all duration-150"
                style={{ width: `${scrollProgress}%` }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <motion.a
                        href="#hero"
                        whileHover={{ scale: 1.03 }}
                        className="flex items-center space-x-2"
                    >
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <img
                                alt="WOKE"
                                className="object-cover rounded-lg mix-blend-multiply"
                                src={process.env.PUBLIC_URL + '/img/WOKE.png'}
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="font-display font-bold text-base sm:text-lg bg-gradient-to-r from-[#8E5B6D] via-[#B8637D] to-[#DF7395] bg-clip-text text-transparent">
                                    {SITE_CONFIG.festivalName}
                                </span>
                                <span className="px-2 py-0.5 text-[11px] bg-wk-lime font-semibold text-wk-plum rounded-full">
                                    {SITE_CONFIG.edition}
                                </span>
                            </div>
                            <p className="text-[11px] sm:text-xs font-semibold text-wk-muted">
                                SMPIT Darul Qur-an Mulia Putri
                            </p>
                        </div>
                    </motion.a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`relative py-1 text-sm font-semibold transition-colors duration-200 ${
                                        isActive
                                            ? 'text-wk-magenta'
                                            : 'text-gray-700 hover:text-wk-pinkDark'
                                    }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-wk-pink to-wk-magenta" />
                                    )}
                                </a>
                            );
                        })}

                        <a
                            href="#categories"
                            className="inline-flex items-center gap-1.5 bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-bold text-xs px-4 py-2 rounded-full shadow-xs transition-all"
                        >
                            Daftar Lomba
                            <ArrowRight className="w-3.5 h-3.5" />
                        </a>

                        {totalItems > 0 && (
                            <Button
                                onClick={toggleCart}
                                variant="outline"
                                className="relative border-wk-pink/30 hover:bg-wk-pink/10 hover:text-wk-magenta"
                                aria-label="Buka Keranjang Belanja"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                <span className="absolute -top-2 -right-2 bg-wk-magenta text-wk-white text-xs rounded-full w-5 h-5 flex items-center justify-center border border-white">
                                    {totalItems}
                                </span>
                            </Button>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden flex items-center space-x-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(!isOpen)}
                            className="hover:text-wk-magenta"
                            aria-label="Toggle Menu Navigasi"
                        >
                            {isOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-wk-white border-t border-gray-100 shadow-lg"
                >
                    <div className="px-4 pt-2 pb-4 space-y-1.5">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 rounded-xl font-medium transition-colors duration-200 ${
                                        isActive
                                            ? 'bg-wk-pink/10 text-wk-magenta font-bold'
                                            : 'text-gray-700 hover:text-wk-magenta hover:bg-gray-50'
                                    }`}
                                >
                                    {link.name}
                                </a>
                            );
                        })}
                        <a
                            href="#categories"
                            onClick={() => setIsOpen(false)}
                            className="mt-2 flex items-center justify-center gap-2 w-full bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-bold text-sm py-2.5 rounded-full"
                        >
                            Daftar Lomba Sekarang
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
