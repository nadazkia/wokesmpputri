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
            {/* <!-- 7. KONTAK & LOKASI --> */}
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="bg-gradient-to-br from-[#F9E8EE] via-[#FBF7F8] to-[#F3F6DF] rounded-3xl p-8 sm:p-12 border border-wk-pink/30 shadow-md overflow-hidden relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative grid lg:grid-cols-12 gap-10 items-center"
                    >
                        <div class="lg:col-span-7 space-y-5">
                            <span class="inline-block px-3.5 py-1 rounded-full bg-wk-pink/15 text-wk-magenta text-xs font-bold uppercase tracking-wider">
                                Kontak & Lokasi Acara
                            </span>
                            <h2 class="font-display text-3xl sm:text-4xl font-bold text-wk-plum">
                                Hubungi Panitia WOKEFEST 2027
                            </h2>
                            <p class="text-wk-charcoal text-sm sm:text-base leading-relaxed">
                                Tim panitia SMPIT Darul Qur-an Mulia Putri siap membantu informasi pendaftaran individu, delegasi sekolah, maupun surat undangan resmi.
                            </p>

                            <div class="space-y-3.5 pt-2 text-sm">
                                <div class="flex items-start gap-3">
                                    <i class="fa-solid fa-location-dot text-wk-pink mt-1"></i>
                                    <div>
                                        <p class="font-bold text-wk-plum">Pesantren Terpadu Darul Qur-an Mulia Putri</p>
                                        <p class="text-wk-muted">Jl. Puspiptek – Pembangunan, Pabuaran, Kec. Gunung Sindur, Kabupaten Bogor, Jawa Barat 16340</p>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Social Media & Map Links --> */}
                            <div class="flex flex-wrap items-center gap-3 pt-3">
                                <a href="https://www.instagram.com/wokefest.smpputri" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-wk-pink/10 border border-wk-pink/35 text-wk-magenta text-xs font-bold transition-colors shadow-2xs">
                                    <Instagram className="w-5 h-5" />@wokefest.smpputri
                                </a>
                                <a href="https://maps.google.com/?q=SMPIT+Darul+Qur-an+Mulia+Gunung+Sindur" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-wk-pink/10 border border-wk-pink/35 text-wk-magenta text-xs font-bold transition-colors shadow-2xs">
                                    <MapPin className="w-5 h-5" />Petunjuk Arah Google Maps
                                </a>
                            </div>
                        </div>

                        {/* <!-- Card CTA WhatsApp --> */}
                        <div class="lg:col-span-5">
                            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-wk-pink/25 shadow-md">
                                <div class="flex items-center gap-3.5 mb-4">
                                    <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 class="font-bold text-lg text-wk-plum">WhatsApp Panitia</h3>
                                        <p class="text-xs text-wk-magenta font-semibold">Fast Response • Humas SMPIT DQM Putri</p>
                                    </div>
                                </div>
                                <p class="text-sm text-wk-muted mb-6 leading-relaxed">
                                    Konfirmasi pembayaran lomba, cek ketersediaan kuota peserta, atau minta surat undangan resmi untuk sekolah Anda.
                                </p>
                                <Button
                                    size="lg"
                                    className="w-full flex items-center justify-center gap-2.5 bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-extrabold text-sm py-6 px-5 rounded-full shadow-sm transition-all"
                                    onClick={() => window.open(`https://wa.me/${SITE_CONFIG.cphumas1}?text=Assalamu'alaikum%20Panitia%20WOKEFEST%202027%20SMPIT%20DQM%20Putri,%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20lomba.`, '_blank')}
                                >
                                    Chat WhatsApp Panitia
                                </Button>
                                <Button
                                    size="lg"
                                    onClick={handleRegister}
                                    className="w-full flex items-center justify-center mt-3 bg-white/85 hover:bg-wk-pink/10 border-2 border-wk-pink text-wk-magenta font-semibold text-sm py-6 px-5 rounded-full shadow-sm transition-all"
                                >
                                    Daftar Sekarang
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
                {/* <div className="absolute opacity-10">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-wk-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-72 h-72 bg-wk-gold rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-700"></div>
                </div> */}
            </div>


        </section>
    );
};

export default CTA;