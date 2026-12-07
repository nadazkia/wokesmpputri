import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Car, Utensils, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = useMemo(() => [
        {
            question: 'Apakah orangtua atau guru pendamping laki-laki diperbolehkan masuk ke area lomba putri?',
            answer: 'Pendamping laki-laki diperbolehkan masuk ke area perlombaan. Namun, demi menjaga aturan kawasan sekolah Putri, area pendamping laki-laki dibatasi hanya di area lomba, masjid, dan area parkir. Pendamping laki-laki tidak diperbolehkan masuk ke area asrama putri.'
        },
        {
            question: 'Bagaimana ketentuan konsumsi dan fasilitas ibadah selama acara berlangsung?',
            answer: 'Peserta yang terdaftar akan mendapatkan paket konsumsi sesuai ketentuan cabang lomba. Selain itu, tersedia area bazar kuliner halal di sekitar lokasi acara bagi orang tua dan pendamping, serta fasilitas masjid terpisah untuk putra dan putri.'
        },
        {
            question: 'Apakah masyarakat umum bisa menonton acara?',
            answer: `Ya! Kami menyediakan akses bagi masyarakat umum yang ingin menyaksikan Wonder Talk (21-22 Januari ${SITE_CONFIG.edition}) dan Wonder Concert Amal Palestina (23 Januari ${SITE_CONFIG.edition}). Hubungi panitia untuk informasi ketersediaan tiket.`
        },
        {
            question: 'Apa saja ketentuan umum bagi peserta eksternal (SD/MI & SMP/MTs)?',
            answer: 'Peserta merupakan siswa/siswi aktif SD/MI atau SMP/MTs yang dibuktikan dengan kartu pelajar/surat keterangan sekolah, mengenakan busana yang sopan selama berada di lingkungan pesantren, serta hadir melakukan daftar ulang minimal 30 menit sebelum lomba dimulai.'
        },
        {
            question: 'Bagaimana cara mendaftar lomba untuk sekolah atau individu?',
            answer: 'Pilih cabang lomba pada bagian Pusat Kompetisi Pelajar di atas, unduh Juknis Lomba untuk membaca aturan lengkap, lalu klik tombol Daftar Lomba untuk terhubung langsung dengan Contact Person panitia via WhatsApp.'
        }
    ], []);

    const filteredFaqs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return faqs;
        return faqs.filter(
            (item) =>
                item.question.toLowerCase().includes(q) ||
                item.answer.toLowerCase().includes(q)
        );
    }, [faqs, searchQuery]);

    return (
        <section id="faq" className="py-20 bg-wk-sky relative z-10 sm:py-24 border-t border-wk-pink/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-3.5 py-1 rounded-full bg-wk-pink/15 text-wk-magenta text-xs font-bold uppercase tracking-wider mb-3">
                        Panduan Wali &amp; Sekolah
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-wk-plum mb-4">
                        Panduan Orang Tua &amp; Guru Pendamping
                    </h2>
                    <p className="text-base sm:text-lg text-wk-muted">
                        Informasi penting mengenai tata tertib area pesantren putri, parkir, konsumsi, serta pertanyaan yang sering diajukan.
                    </p>
                </motion.div>

                {/* 2 Quick Guideline Cards for Companions */}
                <div className="grid md:grid-cols-2 gap-5 mb-10">
                    <div className="p-6 rounded-3xl bg-white/95 border border-wk-pink/20 shadow-xs">
                        <div className="w-11 h-11 rounded-2xl bg-wk-lime/65 text-wk-plum flex items-center justify-center mb-3">
                            <Car className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-base text-wk-plum mb-1.5">Parkir &amp; Titik Drop-Off</h3>
                        <p className="text-xs sm:text-sm text-wk-muted leading-relaxed">
                            Tersedia area parkir terbatas yang akan dipandu oleh petugas keamanan menuju titik drop-off peserta dan pendamping.
                        </p>
                    </div>
                    <div className="p-6 rounded-3xl bg-white/95 border border-wk-pink/20 shadow-xs">
                        <div className="w-11 h-11 rounded-2xl bg-wk-pink/15 text-wk-magenta flex items-center justify-center mb-3">
                            <Utensils className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-base text-wk-plum mb-1.5">Konsumsi &amp; Masjid</h3>
                        <p className="text-xs sm:text-sm text-wk-muted leading-relaxed">
                            Tersedia area bazar kuliner halal serta fasilitas masjid terpisah yang nyaman untuk peserta dan pendamping.
                        </p>
                    </div>
                </div>

                {/* Quick Search Filter */}
                <div className="relative mb-6">
                    <Search className="w-4 h-4 text-wk-plum/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setOpenIndex(0);
                        }}
                        placeholder="Cari pertanyaan cepat (misal: parkir, konsumsi, daftar, pendamping)..."
                        aria-label="Cari pertanyaan FAQ"
                        className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white border border-wk-pink/25 text-sm text-wk-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-wk-pink/50 shadow-xs"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Bersihkan pencarian FAQ"
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-wk-magenta"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {filteredFaqs.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-wk-pink/20 p-6 text-center text-sm text-wk-muted">
                            Pertanyaan dengan kata kunci <strong>"{searchQuery}"</strong> tidak ditemukan. Silakan hubungi panitia melalui WhatsApp di bawah.
                        </div>
                    ) : (
                        filteredFaqs.map((faq, index) => (
                            <motion.div
                                key={faq.question}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="bg-wk-white rounded-xl border border-wk-pink/20 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-wk-pink/5 transition-colors"
                                >
                                    <span className="font-semibold text-wk-plum pr-4">{faq.question}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-wk-magenta flex-shrink-0 transition-transform duration-300 ${
                                            openIndex === index ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 pb-5 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-wk-pink/10 pt-4">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
