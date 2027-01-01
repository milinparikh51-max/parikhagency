import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { BrandLogoMark } from '../ui/Doodles';

const CinematicIntro = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 1250);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {isVisible && (
                <Motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none touch-none bg-[#FAF8F2]"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.45 } }}
                >
                    <Motion.div
                        className="relative flex flex-col items-center gap-4 px-6"
                        initial={{ opacity: 0, scale: 0.9, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                    >
                        <BrandLogoMark size="w-16 h-16" />
                        <h1 className="font-marker text-4xl sm:text-5xl text-[#171717] tracking-wide">
                            PARIKH <span className="text-[#743BFF]">AGENCY</span>
                        </h1>
                        <div className="h-1.5 w-32 rounded-full bg-[#D7FF45] overflow-hidden">
                            <Motion.div
                                className="h-full bg-[#743BFF] rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 0.9, ease: 'easeInOut' }}
                            />
                        </div>
                        <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#171717]/60">
                            Your Ideas. Our Creativity.
                        </p>
                    </Motion.div>
                </Motion.div>
            )}
        </AnimatePresence>
    );
};

export default CinematicIntro;
