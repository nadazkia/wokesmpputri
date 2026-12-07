import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: 'Apakah orangtua atau guru pendamping laki-laki diperbolehkan masuk ke area lomba putri?',
            answer: 'Pendamping laki-laki diperbolehkan masuk ke area perlombaan. Namun, demi menjaga aturan kawasan sekolah Putri, area pendamping laki-laki dibatasi hanya di area lomba, masjid, area parkir. Pendamping laki-laki tidak diperbolehkan masuk ke area asrama putri.'
        },
        {
            question: 'Bagaimana ketentuan konsumsi dan fasilitas Ibadah selama acara berlangsung?',
            answer: 'Peserta yang terdaftar akan mendapatkan paket konsumsi sesuai ketentuan cabang lomba. Selain itu, tersedia area bazar kuliner halal di sekitar lokasi acara bagi orang tua dan pendamping, serta fasilitas masjid terpisah untuk putra dan putri.'
        },
        {
            question: 'Apakah masyarakat umum bisa menonton acara?',
            answer: 'Ya! Kami membuka penjualan tiket untuk masyarakat umum yang ingin menyaksikan Wonder Talk (21-22 Januari 2027), dan Wonder Concert (23 Januari 2027)'
        },
        {
            question: 'Apa saja ketentuan umum bagi peserta eksternal (SD/MI & SMP/MTs)?',
            answer: 'Peserta merupakan siswa/siswi aktif SD/MI atau SMP/MTs yang dibuktikan dengan kartu pelajar/surat keterangan sekolah, mengenakan busana yang sopan selama berada di lingkungan pesantren, serta hadir melakukan daftar ulang minimal 30 menit sebelum lomba dimulai.'
        },
        {
            question: 'Bagaimana cara mendaftar lomba untuk sekolah?',
            answer: 'Pendaftaran dapat dilakukan dengan mengisi formulir online di website ini. Pastikan melampirkan surat keterangan dari sekolah asal.'
        }
    ];

    return (
        <section id="faq" className="py-20 bg-wk-sky relative z-10 sm:py-24 border-t border-wk-pink/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span class="inline-block px-3.5 py-1 rounded-full bg-wk-pink/15 text-wk-magenta text-xs font-bold uppercase tracking-wider mb-3">
                        Panduan Wali & Sekolah
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-wk-plum mb-4">
                        Panduan Orang Tua & Guru Pendamping
                    </h2>
                    <p className="text-lg text-gray-600">
                        Informasi penting mengenai tata tertib area pesantren putri, parkir, konsumsi, serta pertanyaan yang sering diajukan.
                    </p>
                </motion.div>
                {/* <!-- 3 Quick Guideline Cards for Companions --> */}
                <div class="grid md:grid-cols-2 gap-5 mb-10">
                    <div class="p-6 rounded-3xl bg-white/95 border border-wk-pink/20 shadow-xs">
                        <div class="w-11 h-11 rounded-2xl bg-wk-lime/65 text-wk-plum flex items-center justify-center text-lg mb-3">
                            <i class="fa-solid fa-square-parking"></i>
                        </div>
                        <h3 class="font-bold text-base text-wk-plum mb-1.5">Parkir & Titik Drop-Off</h3>
                        <p class="text-xs sm:text-sm text-wk-muted leading-relaxed">
                            Tersedia terbatas parkir mobil yang akan di pandu  oleh petugas keamanan menuju titik drop-off.
                        </p>
                    </div>
                    <div class="p-6 rounded-3xl bg-white/95 border border-wk-pink/20 shadow-xs">
                        <div class="w-11 h-11 rounded-2xl bg-wk-pink/15 text-wk-pink flex items-center justify-center text-lg mb-3">
                            <i class="fa-solid fa-utensils"></i>
                        </div>
                        <h3 class="font-bold text-base text-wk-plum mb-1.5">Konsumsi & Masjid</h3>
                        <p class="text-xs sm:text-sm text-wk-muted leading-relaxed">
                            Tersedia area bazar kuliner halal dan masjid untuk peserta dan pendamping.
                        </p>
                    </div>
                </div>


                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="bg-wk-white rounded-xl border border-wk-orange/20 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-wk-lightOrange/10 transition-colors"
                            >
                                <span className="font-semibold text-wk-plum pr-4">{faq.question}</span>
                                <ChevronDown
                                    className={`w-5 h-5 text-wk-orange flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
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
                                        <div className="px-6 pb-5 text-gray-600 border-t border-wk-orange/10 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;