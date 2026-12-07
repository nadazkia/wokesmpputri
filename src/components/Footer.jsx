import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 bg-gradient-to-br from-wk-charcoal to-wk-pink text-wk-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-2">
                    <div className="flex items-center space-x-2 mb-4">
                        <div className="w-10 h-10 bg-wk-white rounded-full flex items-center justify-center">
                            <img alt="Profile" className="object-cover mix-blend-multiply" src={process.env.PUBLIC_URL + '/img/WOKE.png'} />
                        </div>
                        <span className="text-xl font-bold">{SITE_CONFIG.festivalName} {SITE_CONFIG.edition}</span>
                    </div>
                    <div className="flex gap-6 text-sm text-wk-white/60 mb-4">
                        <span>SMPIT Darul Qur-an Mulia</span>
                        <a href="#admin" className="hover:text-wk-gold transition-colors font-medium">
                            Portal Panitia
                        </a>
                    </div>
                </div>

                <div className="border-t border-wk-white/20 pt-6">
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                        <p className="text-wk-white/60 text-sm">
                            © {currentYear} {SITE_CONFIG.festivalName}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
