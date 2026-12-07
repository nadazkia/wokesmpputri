import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight, Phone, MapPin, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const CTA = () => {
    const handleRegister = () => {
        const element = document.getElementById('categories');
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="register-form" className="relative z-10 py-16 sm:py-24 border-t border-wk-pink/15 bg-white/70">
            {/* KONTAK & LOKASI */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-br from-[#F9E8EE] via-[#FBF7F8] to-[#F3F6DF] rounded-3xl p-8 sm:p-12 border border-wk-pink/30 shadow-md overflow-hidden relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative grid lg:grid-cols-12 gap-10 items-center"
                    >
                        <div className="lg:col-span-7 space-y-5">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-wk-pink/15 text-wk-magenta text-xs font-bold uppercase tracking-wider">
                                Kontak &amp; Lokasi Acara
                            </span>
                            <h2 className="font-display text-3xl sm:text-4xl font-bold text-wk-plum">
                                Hubungi Panitia WOKEFEST {SITE_CONFIG.edition}
                            </h2>
                            <p className="text-wk-charcoal text-sm sm:text-base leading-relaxed">
                                Tim panitia SMPIT Darul Qur-an Mulia Putri siap membantu informasi pendaftaran individu, delegasi sekolah, maupun surat undangan resmi.
                            </p>

                            <div className="space-y-3.5 pt-2 text-sm">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-wk-pink mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-bold text-wk-plum">SMPIT Darul Qur-an Mulia Putri (SMPIT DQ2 Putri)</p>
                                        <p className="text-wk-muted">Jl. Puspiptek – Pembangunan, Pabuaran, Kec. Gunung Sindur, Kabupaten Bogor, Jawa Barat 16340</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media & Map Links */}
                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <a href={SITE_CONFIG.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-wk-pink/10 border border-wk-pink/35 text-wk-magenta text-xs font-bold transition-colors shadow-2xs">
                                    <Instagram className="w-5 h-5" />@wokefest.smpputri
                                </a>
                                <a href={SITE_CONFIG.socialMedia.maps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-wk-pink/10 border border-wk-pink/35 text-wk-magenta text-xs font-bold transition-colors shadow-2xs">
                                    <MapPin className="w-5 h-5" />Petunjuk Arah Google Maps
                                </a>
                            </div>
                        </div>

                        {/* Card CTA WhatsApp */}
                        <div className="lg:col-span-5">
                            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-wk-pink/25 shadow-md">
                                <div className="flex items-center gap-3.5 mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-wk-plum">WhatsApp Panitia</h3>
                                        <p className="text-xs text-wk-magenta font-semibold">Fast Response • Humas WOKE SMPIT DQM Putri</p>
                                    </div>
                                </div>
                                <p className="text-sm text-wk-muted mb-6 leading-relaxed">
                                    Konfirmasi pembayaran lomba, cek ketersediaan kuota peserta, atau minta surat undangan resmi untuk sekolah Anda.
                                </p>
                                <Button
                                    size="lg"
                                    className="w-full flex items-center justify-center gap-2.5 bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-extrabold text-sm py-6 px-5 rounded-full shadow-sm transition-all"
                                    onClick={() => window.open(`https://wa.me/${SITE_CONFIG.cphumas2}?text=${encodeURIComponent(`Assalamu'alaikum Panitia WOKEFEST ${SITE_CONFIG.edition} SMPIT DQM Putri, saya ingin bertanya mengenai pendaftaran lomba.`)}`, '_blank')}
                                >
                                    Chat WhatsApp Panitia
                                </Button>
                                <Button
                                    size="lg"
                                    onClick={handleRegister}
                                    className="w-full flex items-center justify-center mt-3 bg-white/85 hover:bg-wk-pink/10 border-2 border-wk-pink text-wk-magenta font-semibold text-sm py-6 px-5 rounded-full shadow-sm transition-all group"
                                >
                                    Daftar Sekarang
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CTA;