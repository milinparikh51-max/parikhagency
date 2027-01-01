import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BrandLogoMark, TornDivider } from '../ui/Doodles';

const INSTAGRAM_URL = 'https://www.instagram.com/milinparikh7';
const MAPS_URL = 'https://maps.app.goo.gl/JpUVv3nW43EZqZ339';
const WHATSAPP_URL = 'https://wa.me/916357533557';

const Footer = () => {
    const { trackClick } = useStore();

    return (
        <footer id="contact" className="relative bg-[#171717] text-white mt-auto">
            {/* Torn paper top transition */}
            <div className="bg-[#FAF8F2] -mb-px">
                <TornDivider fill="#171717" />
            </div>

            <div
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10"
                style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-10 border-b border-white/10">
                    {/* Brand */}
                    <div className="lg:col-span-3 space-y-3">
                        <Link
                            to="/"
                            onClick={() => trackClick('Footer: Logo')}
                            className="inline-flex items-center gap-2.5 group"
                        >
                            <BrandLogoMark size="w-9 h-9" />
                            <div className="leading-none">
                                <span className="block font-display text-lg font-bold tracking-tight text-white">
                                    PARIKH
                                </span>
                                <span className="block font-display text-sm font-bold tracking-[0.14em] text-white/90">
                                    AGENCY
                                </span>
                            </div>
                        </Link>
                        <p className="font-marker text-base text-[#9366FF] -rotate-1">
                            Your Ideas. Our Creativity.
                        </p>
                    </div>

                    {/* Address */}
                    <div className="lg:col-span-3">
                        <a
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackClick('Footer: Map Address')}
                            className="flex items-start gap-3 text-sm text-white/80 hover:text-[#D7FF45] transition-colors"
                        >
                            <span className="w-8 h-8 rounded-full bg-[#D7FF45]/15 text-[#D7FF45] flex items-center justify-center shrink-0 mt-0.5">
                                <MapPin className="w-4 h-4" />
                            </span>
                            <span>
                                M.G. Road, Opp. Old Bata Shop,
                                <br />
                                Porbandar, Gujarat – 360575.
                            </span>
                        </a>
                    </div>

                    {/* Phone & Instagram */}
                    <div className="lg:col-span-3 space-y-3">
                        <a
                            href="tel:9426933555"
                            onClick={() => trackClick('Footer: Phone')}
                            className="flex items-center gap-3 text-sm text-white/80 hover:text-[#D7FF45] transition-colors"
                        >
                            <span className="w-8 h-8 rounded-full bg-[#D7FF45]/15 text-[#D7FF45] flex items-center justify-center shrink-0">
                                <Phone className="w-4 h-4" />
                            </span>
                            <span>9426933555</span>
                        </a>
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackClick('Footer: Instagram')}
                            className="flex items-center gap-3 text-sm text-white/80 hover:text-[#D7FF45] transition-colors"
                        >
                            <span className="w-8 h-8 rounded-full bg-[#D7FF45]/15 text-[#D7FF45] flex items-center justify-center shrink-0">
                                <Instagram className="w-4 h-4" />
                            </span>
                            <span>@milinparikh7</span>
                        </a>
                    </div>

                    {/* Hours & Follow */}
                    <div className="lg:col-span-3 space-y-3">
                        <div className="flex items-start gap-3 text-sm text-white/80">
                            <span className="w-8 h-8 rounded-full bg-[#743BFF]/25 text-[#9366FF] flex items-center justify-center shrink-0 mt-0.5">
                                <Clock className="w-4 h-4" />
                            </span>
                            <div>
                                <p className="font-semibold text-white">Business Hours</p>
                                <p className="text-white/70">9:00 AM – 9:00 PM</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FF7545] text-white flex items-center justify-center transition-colors"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D7FF45] hover:text-[#171717] text-white flex items-center justify-center transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>
                            <a
                                href={MAPS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Store location"
                                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#743BFF] text-white flex items-center justify-center transition-colors"
                            >
                                <MapPin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom links bar */}
                <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/55">
                    <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <Link to="/products" className="hover:text-white transition-colors">Shop</Link>
                        <Link to="/about" className="hover:text-white transition-colors">About</Link>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                        <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/about" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
                    </div>
                    <p className="text-center sm:text-right">
                        © {new Date().getFullYear()} PARIKH AGENCY · Developed &amp; Designed by{' '}
                        <span className="text-[#D7FF45] font-bold">MILIN PARIKH</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
