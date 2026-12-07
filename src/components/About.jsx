import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Heart, Music, Ticket } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';


const About = () => {
    const mainEvents = [
        {
            icon: Trophy,
            title: 'Wondercompetition',
            bgcolor: 'from-wk-lime to-wk-orange',
            description: `Terdapat 6 cabang lomba tingkat SD/MI dan 4 tingkat SMP/MTs yang terdiri dari MHQ, Mewarnai, Dongeng, LCCU, Pantonim, Tari Tradisional, Basket, Paskibra, dan Pramuka.`
        },
        {
            icon: Users,
            title: 'Wondertalk',
            bgcolor: 'from-wk-sky to-blue-700',
            description: 'Sesi diskusi dan berbagi pengalaman dengan Gueststar yang akan membahas topik seputar pendidikan, kreativitas, dan pengembangan diri.'
        },
        {
            icon: Heart,
            title: 'Wonderwarmth ',
            bgcolor: 'from-wk-red to-wk-magenta',
            description: 'Rangkaian Wonderkind Festival yang berfokus pada kegiatan sosial berupa penggalangan pakaian, sembako, dan donasi sukarela untuk diberikan kepada panti asuhan terdekat yang membutuhkan.'
        },
        {
            icon: Music,
            title: 'Wonderconcert',
            bgcolor: 'from-wk-timerYellow to-secondary',
            description: 'Konser Amal yang 100% hasil penjualan tiketnya akan disalurkan untuk membantu perjuangan rakyat Palestina. Konser dipadukan dengan musik dan kreativitas generasi muda yang akan dilaksanakan pada hari terakhir yaitu Sabtu, 23 Januari 2027.'
        }
    ];

    return (
        <section id="about" className="py-20 bg-gradient-to-b from-wk-white via-wk-lightOrange/20 to-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                    {/*<!-- Left Column: Sambutan & Narasi -->*/}
                    <div class="lg:col-span-6 space-y-5">
                        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-wk-pink/15 text-wk-magenta text-xs font-semibold uppercase tracking-wider mb-4">
                            Tentang WOKEFEST SMP Putri
                        </div>
                        {/* <div className="inline-flex items-center justify-center bg-wk-lightOrange/20 rounded-full px-4 py-1 mb-4">
                        <Ticket className="w-4 h-4 text-wk-red mr-2" />
                        <span className="text-wk-darkRed text-sm font-semibold">Tiket Umum Tersedia!</span>
                    </div> */}
                        <h2 class="font-display text-3xl sm:text-4xl font-bold text-wk-plum leading-snug">
                            {SITE_CONFIG.tagline}
                        </h2>
                        {/* <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
                            Wonderkind Festival merupakan acara tahunan Pesantren Terpadu Darul Qur’an Mulia. Wonderkind Festival di unit SMP pertama kali dilaksanakan tahun 2024.
                            Dengan semangat "{SITE_CONFIG.tagline}", festival ini kembali hadir selama 4 hari pada {SITE_CONFIG.dates}.
                        </p> */}
                        <p class="text-wk-charcoal text-sm sm:text-base leading-relaxed">
                            <strong class="text-wk-plum">Wonderkind Festival (WOKEFEST) 2027</strong> unit <strong class="text-wk-magenta">SMPIT Darul Qur'an Mulia Putri</strong> hadir sebagai ruang kompetisi positif dan syiar pendidikan bagi siswi jenjang SD/MI dan SMP/MTs.
                        </p>
                        <p class="text-wk-charcoal text-sm sm:text-base leading-relaxed">
                            Filosofi <em>“Pardipta Jiwa Tumbuhkan Samasta”</em> bermakna menyalakan cahaya lentera dalam jiwa setiap muslimah muda agar kelak tumbuh memberi manfaat, prestasi, dan keberkahan bagi semesta alam.
                        </p>

                        {/* <!-- Quote Box Sambutan --> */}
                        <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FDF6F8] to-[#F7F9EC] border-l-4 border-wk-pink shadow-xs">
                            <p class="text-sm italic text-wk-charcoal mb-2.5 leading-relaxed">
                                “Kami menyambut hangat kehadiran para delegasi sekolah, guru pendamping, dan orang tua wali di kampus Putri Darul Qur'an Mulia untuk merayakan semangat belajar, ukhuwah, dan prestasi.”
                            </p>
                            <p class="text-xs font-bold text-wk-magenta">— Panitia Pelaksana WOKEFEST 2027 SMPIT DQM Putri</p>
                        </div>
                    </div>
                    {/* <!-- Right Column: 3 Poin Keunggulan --> */}
                    <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
                        {mainEvents.map((event, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="bg-wk-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-wk-orange/20 relative overflow-hidden"
                            >
                                <div clasdName="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${event.bgcolor} rounded-xl flex items-center justify-center mb-4`}>
                                        <event.icon className="w-7 h-7 text-wk-white" />
                                    </div>
                                    <div>
                                        <h3 className="flex font-bold text-lg text-wk-plum mb-1">{event.title}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-woke-muted leading-relaxed">{event.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;