import React from 'react';

export const CrownDoodle = ({ className = 'w-10 h-10 text-[#FF7545]' }) => (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
        <path
            d="M8 38L13 15L26 26L33 10L41 26L53 14L56 38H8Z"
            fill="#FFD43B"
            stroke="#171717"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
        />
        <circle cx="13" cy="12" r="3" fill="#FF7545" stroke="#171717" strokeWidth="2.5" />
        <circle cx="33" cy="7" r="3.2" fill="#FF7545" stroke="#171717" strokeWidth="2.5" />
        <circle cx="53" cy="11" r="3" fill="#FF7545" stroke="#171717" strokeWidth="2.5" />
    </svg>
);

export const StarDoodle = ({ className = 'w-7 h-7 text-[#171717]' }) => (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
            d="M18 3C18.5 11.5 24.5 17.5 33 18C24.5 18.5 18.5 24.5 18 33C17.5 24.5 11.5 18.5 3 18C11.5 17.5 17.5 11.5 18 3Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
        />
    </svg>
);

export const HeartDoodle = ({ className = 'w-8 h-8 text-[#743BFF]' }) => (
    <svg viewBox="0 0 40 36" fill="none" className={className} aria-hidden="true">
        <path
            d="M20 31C11 24 5 18.5 5 11.5C5 7 8.5 4 12.8 4C15.8 4 18.5 5.8 20 8.5C21.5 5.8 24.2 4 27.2 4C31.5 4 35 7 35 11.5C35 18.5 29 24 20 31Z"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const BurstLinesDoodle = ({ className = 'w-10 h-10 text-[#171717]' }) => (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M8 18L22 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M12 29L34 22" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 40L32 36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
);

export const CurvedArrowDoodle = ({ className = 'w-16 h-12 text-[#171717]' }) => (
    <svg viewBox="0 0 80 54" fill="none" className={className} aria-hidden="true">
        <path
            d="M6 12C22 8 44 14 58 38"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
        <path
            d="M46 36L59 40L62 27"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const ArrowDownLeftDoodle = ({ className = 'w-12 h-16 text-[#171717]' }) => (
    <svg viewBox="0 0 56 72" fill="none" className={className} aria-hidden="true">
        <path
            d="M42 6C46 28 36 48 14 58"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
        <path
            d="M15 44L12 59L26 62"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const BrushUnderline = ({ className = 'w-full h-4 text-[#743BFF]' }) => (
    <svg viewBox="0 0 320 20" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
        <path
            d="M4 13C78 5 186 4 316 12"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
        />
    </svg>
);

export const BrandLogoMark = ({ size = 'w-9 h-9' }) => (
    <div className={`${size} rounded-xl bg-[#743BFF] flex items-center justify-center shadow-md shadow-[#743BFF]/25 shrink-0`}>
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6" aria-hidden="true">
            <path
                d="M10 29V9C10 7.9 10.9 7 12 7H20.5C25.2 7 28 9.9 28 14C28 18.2 25.1 21 20.5 21H15.5V29H10Z"
                fill="white"
            />
            <path
                d="M15.5 12V16H19.8C21.6 16 22.7 15.1 22.7 14C22.7 12.9 21.6 12 19.8 12H15.5Z"
                fill="#743BFF"
            />
            <circle cx="24" cy="26.5" r="3" fill="#D7FF45" />
        </svg>
    </div>
);

export const TornDivider = ({ fill = '#FAF8F2', flip = false, className = '' }) => (
    <div
        className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
        aria-hidden="true"
    >
        <svg viewBox="0 0 1440 42" fill="none" preserveAspectRatio="none" className="w-full h-7 md:h-9 block">
            <path
                d="M0 24L45 14L92 26L148 11L205 22L264 10L322 25L388 13L452 24L514 9L575 21L642 12L708 26L774 10L838 22L904 11L968 25L1032 13L1096 23L1164 9L1228 24L1294 12L1358 26L1410 15L1440 22V42H0V24Z"
                fill={fill}
            />
        </svg>
    </div>
);
