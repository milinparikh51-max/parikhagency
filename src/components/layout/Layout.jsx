import React from 'react';
import { Outlet } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#171717] relative overflow-x-clip">
            <Navbar />
            <CartDrawer />
            <main className="flex-grow relative z-10">
                <Outlet />
            </main>
            <Footer />

            {/* Floating WhatsApp Button (Mobile-friendly & safe-area aware) */}
            <Motion.a
                href="https://wa.me/916357533557"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="fixed z-40 flex items-center justify-center w-14 h-14 bg-[#D7FF45] text-[#171717] rounded-full border-2 border-[#171717] studio-shadow-lg cursor-pointer group md:hidden"
                style={{
                    bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
                    right: 'max(1.25rem, env(safe-area-inset-right))',
                }}
            >
                <MessageCircle className="w-6 h-6 fill-current" />
            </Motion.a>
        </div>
    );
};

export default Layout;
