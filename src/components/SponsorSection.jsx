import React, { useState } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Sparkles } from "lucide-react";
import { Button } from './ui/button';
import { SITE_CONFIG } from '../config/siteConfig';

const SPONSORS_AND_PARTNERS = [
    { name: "Bank Syariah Indonesia", logo: "/img/sponsor/BSI.png" },
    { name: "Telkomsel", logo: "/img/sponsor/TELKOMSEL.png" },
    { name: "Gramedia", logo: "/img/sponsor/GRAMEDIA.png" },
    { name: "Paragon Corp", logo: "/img/sponsor/PARAGON CORP.png" },
    { name: "Sosro", logo: "/img/sponsor/SOSRO.png" },
    { name: "Clandestin Group", logo: "/img/sponsor/CLANDESTIN GROUP.png", darkBg: true },
    { name: "Ichitan", logo: "/img/sponsor/ICHITAN.png" },
    { name: "Muslim Records", logo: "/img/sponsor/MUSLIM RECORDS.jpeg" },
    { name: "Yakult", logo: "/img/sponsor/YAKULT.png" },
    { name: "Majelis Telkomsel Taqwa", logo: "/img/sponsor/MAJELIS TELKOMSEL TAQWA.png" },
    { name: "Elex Media Komputindo", logo: "/img/sponsor/ELEX MEDIA KOMPUTINDO.png" },
    { name: "Kino Indonesia", logo: "/img/sponsor/KINO.png" },
    { name: "Waroeng Steak & Shake", logo: "/img/sponsor/WAROENG STEAK.jpg" },
    { name: "Imperial Digital Printing", logo: "/img/sponsor/IMPERIAL DIGITAL PRINTING.png" },
    { name: "Cakra Medika", logo: "/img/sponsor/CAKRA MEDIKA.png" },
    { name: "Garuda Mitra Solusindo", logo: "/img/sponsor/GARUDA MITRA SOLUSINDO.jpg" },
    { name: "Karya Siber Mandiri", logo: "/img/sponsor/KARYA SIBER MANDIRI.jpg" },
    { name: "Mahroja Orifa", logo: "/img/sponsor/MAHROJA ORIFA.jpg" },
    { name: "Mansur Arif", logo: "/img/sponsor/MANSUR ARIF.jpg" },
    { name: "Mudahan Tilah", logo: "/img/sponsor/MUDAHAN TILAH.png" },
    { name: "Zakafa Tunas Cipta", logo: "/img/sponsor/ZAKAFA TUNAS CIPTA.jpeg" },
    { name: "Ngaji Literasi", logo: "/img/sponsor/NGAJI LITERASI.jpg" },
];

const SponsorCard = ({ item, index }) => {
    const [imgError, setImgError] = useState(false);
    const encodedSrc = encodeURI((process.env.PUBLIC_URL || '') + item.logo);
    const isDark = Boolean(item.darkBg);

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.4) }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -4 }}
            className={`group rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col items-center justify-between h-32 sm:h-36 relative overflow-hidden ${isDark
                    ? 'bg-gradient-to-br from-[#4D2A3A] to-[#2F1823] border-wk-pink/35 hover:border-wk-lime/70'
                    : 'bg-white border-wk-pink/15 hover:border-wk-pink/45'
                }`}
            title={item.name}
        >
            {/* Subtle top accent highlight on hover */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-wk-pink via-wk-lime to-wk-magenta opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="flex-1 w-full flex items-center justify-center overflow-hidden px-1">
                {imgError ? (
                    <span className={`font-bold text-xs sm:text-sm text-center leading-snug ${isDark ? 'text-white' : 'text-wk-plum'}`}>
                        {item.name}
                    </span>
                ) : (
                    <img
                        src={encodedSrc}
                        alt={`Logo ${item.name}`}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgError(true)}
                        className="max-h-16 sm:max-h-20 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                )}
            </div>

            <span
                className={`mt-2 text-[11px] font-semibold text-center line-clamp-1 transition-colors ${isDark
                        ? 'text-wk-lavender/90 group-hover:text-wk-lime'
                        : 'text-wk-plum/75 group-hover:text-wk-magenta'
                    }`}
            >
                {item.name}
            </span>
        </motion.div>
    );
};

const SectionTitle = ({ title, subtitle }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
    >
        <div className="inline-flex items-center gap-2 bg-wk-pink/10 text-wk-magenta px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-wk-pink/20">
            <HeartHandshake className="w-4 h-4 text-wk-pinkDark" /> Apresiasi Sponsor & Mitra
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-wk-plum mb-4">
            {title}
        </h2>
        <p className="text-wk-muted max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
    </motion.div>
);

const SponsorSection = () => {
    return (
        <section
            id="sponsor"
            className="py-24 bg-gradient-to-b from-wk-white via-wk-lavender/40 to-wk-white"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <SectionTitle
                    title="Sponsor & Mitra Pendukung"
                    subtitle="Terima kasih yang sebesar-besarnya kepada seluruh sponsor, donatur, dan mitra yang telah membersamai dan menyukseskan Wonderkind Festival."
                />

                {/* ================= SPONSOR & PARTNER SHOWCASE ================= */}
                <div className="mb-16">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 px-1">
                        <div className="flex items-center gap-2 text-sm font-bold text-wk-plum">
                            <Sparkles className="w-4 h-4 text-wk-pinkDark" />
                            <span>Sponsor &amp; Partner Edisi Sebelumnya</span>
                        </div>
                        <span className="text-xs font-semibold bg-white text-wk-magenta border border-wk-pink/25 px-3 py-1 rounded-full shadow-xs">
                            {SPONSORS_AND_PARTNERS.length} Brand &amp; Mitra
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {SPONSORS_AND_PARTNERS.map((item, index) => (
                            <SponsorCard key={item.name} item={item} index={index} />
                        ))}
                    </div>
                </div>

                {/* ================= CTA ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-wk-red to-wk-plum rounded-3xl p-8 sm:p-10 text-center text-wk-white shadow-2xl"
                >
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                        Tertarik Menjadi Sponsor/Donatur Wonderkind Festival {SITE_CONFIG.edition}?
                    </h3>
                    <p className="max-w-2xl mx-auto mb-8 text-wk-lavender leading-relaxed">
                        Dapatkan exposure brand ke ribuan peserta, orang tua, dan puluhan sekolah
                        se-Jabodetabek melalui berbagai paket sponsorship dan kolaborasi acara.
                    </p>
                    <Button
                        asChild
                        className="bg-wk-lime hover:bg-wk-limeHover text-wk-magenta font-bold px-8 sm:px-10 py-6 rounded-xl text-base sm:text-lg shadow-lg transition-all"
                    >
                        <a
                            href={`https://wa.me/${SITE_CONFIG.cpsponsor1}?text=${encodeURIComponent(`Assalamu'alaikum, saya tertarik untuk menjadi sponsor/mitra ${SITE_CONFIG.festivalName} ${SITE_CONFIG.edition}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Kontak Sponsorship
                        </a>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default SponsorSection;
