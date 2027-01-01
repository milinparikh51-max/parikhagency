import React from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import shopFrontImg from '../assets/shop_front.png';

const WHATSAPP_URL = 'https://wa.me/916357533557';

const AboutPage = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
            {/* Intro */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-6 space-y-5"
                >
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#743BFF] bg-[#743BFF]/10 px-3.5 py-1.5 rounded-full">
                        <Sparkles className="w-3.5 h-3.5" /> Est. 1979 · Porbandar
                    </span>
                    <h1 className="font-marker text-4xl sm:text-5xl text-[#171717] leading-tight -rotate-1 origin-left">
                        More Than Just <span className="text-[#743BFF]">a Store.</span>
                    </h1>
                    <p className="text-base sm:text-lg text-[#171717]/75 leading-relaxed">
                        Parikh Agency is your one-stop creative studio in Porbandar — offering creative stationery, digital printing, custom T-shirt &amp; DTF printing, laser engraving, and personalised gifting solutions.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#743BFF] hover:bg-[#5B24DB] text-white font-display font-bold text-sm transition-colors"
                        >
                            Explore Shop <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D7FF45] text-[#171717] font-display font-bold text-sm border border-[#171717]/15"
                        >
                            <MessageCircle className="w-4 h-4 fill-current" />
                            WhatsApp Us
                        </a>
                    </div>
                </Motion.div>

                <Motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-6"
                >
                    <div className="rounded-[2rem] overflow-hidden border-2 border-[#171717]/10 studio-shadow-lg bg-white p-2.5">
                        <img
                            src={shopFrontImg}
                            alt="Parikh Agency Store Front, Porbandar"
                            className="w-full h-auto rounded-[1.5rem] object-cover"
                        />
                    </div>
                </Motion.div>
            </div>

            {/* Store Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white rounded-3xl border border-[#171717]/10 p-6 shadow-sm">
                    <div className="w-10 h-10 rounded-2xl bg-[#743BFF] text-white flex items-center justify-center mb-4">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <h2 className="font-display font-bold text-lg text-[#171717]">Visit Our Studio</h2>
                    <p className="text-sm text-[#171717]/70 mt-1">
                        M.G. Road, Opp. Old Bata Shop, Porbandar, Gujarat – 360575.
                    </p>
                </div>
                <div className="bg-[#D7FF45] rounded-3xl border border-[#171717]/15 p-6 shadow-sm">
                    <div className="w-10 h-10 rounded-2xl bg-[#171717] text-[#D7FF45] flex items-center justify-center mb-4">
                        <Clock className="w-5 h-5" />
                    </div>
                    <h2 className="font-display font-bold text-lg text-[#171717]">Business Hours</h2>
                    <p className="text-sm text-[#171717]/80 mt-1">Open daily: 9:00 AM – 9:00 PM</p>
                </div>
                <div className="bg-[#171717] text-white rounded-3xl p-6 shadow-sm">
                    <div className="w-10 h-10 rounded-2xl bg-[#743BFF] text-white flex items-center justify-center mb-4">
                        <Phone className="w-5 h-5" />
                    </div>
                    <h2 className="font-display font-bold text-lg">Get in Touch</h2>
                    <p className="text-sm text-white/75 mt-1">Phone: 9426933555</p>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
