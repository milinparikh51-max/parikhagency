import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import {
    ArrowRight,
    Sparkles,
    Instagram,
    Gem,
    Rocket,
    PenTool,
    Heart,
    MessageCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ui/ProductCard';
import shopFrontImg from '../assets/shop_front.png';
import {
    CrownDoodle,
    StarDoodle,
    HeartDoodle,
    BurstLinesDoodle,
    CurvedArrowDoodle,
    ArrowDownLeftDoodle,
    BrushUnderline,
    TornDivider,
} from '../components/ui/Doodles';

const BASE = import.meta.env.BASE_URL;
const WHATSAPP_URL = 'https://wa.me/916357533557';
const INSTAGRAM_URL = 'https://www.instagram.com/milinparikh7';

const CATEGORIES = [
    {
        title: 'Stationery',
        subtitle: 'Write Better',
        category: 'Stationery',
        image: `${BASE}images/cat-stationery.jpg`,
        cardClass: 'bg-[#743BFF] text-white',
        subClass: 'text-white/80',
        arrowClass: 'text-white',
    },
    {
        title: 'Digital Printing',
        subtitle: 'Crisp Prints',
        category: 'All',
        image: `${BASE}images/cat-printing.jpg`,
        cardClass: 'bg-[#171717] text-white',
        subClass: 'text-white/75',
        arrowClass: 'text-white',
    },
    {
        title: 'Personalised Gifts',
        subtitle: 'Made to Smile',
        category: 'Mugs',
        image: `${BASE}images/cat-gifts.jpg`,
        cardClass: 'bg-[#D7FF45] text-[#171717]',
        subClass: 'text-[#171717]/75',
        arrowClass: 'text-[#171717]',
    },
    {
        title: 'T-Shirt & DTF Printing',
        subtitle: 'Wear Your Vibe',
        category: 'Apparel',
        image: `${BASE}images/cat-dtf.jpg`,
        cardClass: 'bg-[#EFECE4] text-[#171717] border border-[#171717]/10',
        subClass: 'text-[#171717]/70',
        arrowClass: 'text-[#171717]',
    },
    {
        title: 'Laser Engraving',
        subtitle: 'Wood & Gifts',
        category: 'Accessories',
        image: `${BASE}images/cat-engraving.jpg`,
        cardClass: 'bg-[#743BFF] text-white',
        subClass: 'text-white/80',
        arrowClass: 'text-white',
    },
    {
        title: 'Custom Accessories',
        subtitle: 'Caps & More',
        category: 'Accessories',
        image: `${BASE}images/cat-accessories.jpg`,
        cardClass: 'bg-[#171717] text-white',
        subClass: 'text-white/75',
        arrowClass: 'text-white',
    },
];

const INSTAGRAM_GALLERY = [
    { src: `${BASE}images/showcase-mug.jpg`, alt: 'Custom printed coffee mug' },
    { src: `${BASE}images/cat-stationery.jpg`, alt: 'Creative stationery & pens' },
    { src: `${BASE}images/showcase-tee.jpg`, alt: 'Custom printed black t-shirt' },
    { src: `${BASE}images/cat-engraving.jpg`, alt: 'Laser engraved wooden gifts' },
    { src: `${BASE}images/showcase-cap.jpg`, alt: 'Personalised embroidered cap' },
];

const WHY_CHOOSE_US = [
    { icon: Gem, label: 'Premium Quality', color: 'text-[#743BFF]' },
    { icon: Rocket, label: 'Affordable Prices', color: 'text-[#FF7545]' },
    { icon: PenTool, label: 'Custom Designs', color: 'text-[#171717]' },
    { icon: Heart, label: 'One-Stop Shop', color: 'text-[#743BFF]' },
];

const HomePage = () => {
    const { products, loadingProducts, trackClick } = useStore();

    useEffect(() => {
        trackClick('Main URL Visits (Homepage Loads)');
    }, [trackClick]);

    const trendingProducts = products.slice(0, 4);

    return (
        <div className="bg-[#FAF8F2] text-[#171717] overflow-x-clip">
            {/* =====================================================
                HERO SECTION
               ===================================================== */}
            <section className="relative pt-6 pb-8 md:pt-10 md:pb-12 overflow-hidden">
                {/* Decorative floating stars & doodles */}
                <StarDoodle className="w-6 h-6 text-[#171717]/80 absolute top-24 left-4 md:left-10 pointer-events-none hidden sm:block" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                        {/* Left Copy */}
                        <Motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                            className="lg:col-span-5 relative z-10 text-left"
                        >
                            {/* Crown doodle */}
                            <div className="flex items-center gap-3 mb-1">
                                <Motion.div
                                    animate={{ rotate: [-6, 4, -6] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <CrownDoodle className="w-11 h-9 md:w-12 md:h-10" />
                                </Motion.div>
                                <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#743BFF] bg-[#743BFF]/10 px-3 py-1 rounded-full">
                                    Creative Studio &amp; Store
                                </span>
                            </div>

                            {/* Handwritten headline */}
                            <div className="relative inline-block">
                                <h1 className="font-marker text-[2.85rem] sm:text-6xl xl:text-[4.25rem] leading-[1.02] tracking-tight text-[#171717] -rotate-2 origin-left">
                                    <span className="block">MAKE YOUR</span>
                                    <span className="block">IDEAS</span>
                                    <span className="relative inline-block text-[#743BFF] mt-1">
                                        A REALITY.
                                        <BrushUnderline className="absolute -bottom-2.5 left-0 w-full h-4 text-[#743BFF]" />
                                    </span>
                                </h1>
                                <BurstLinesDoodle className="w-10 h-10 text-[#171717] absolute -right-10 top-8 hidden sm:block" />
                            </div>

                            <p className="mt-7 text-base md:text-lg text-[#171717]/80 font-medium leading-relaxed max-w-md">
                                Discover creative stationery, personalised gifts, premium printing and custom-made products — all under one roof.
                            </p>

                            {/* CTA Buttons */}
                            <div className="mt-7 flex flex-col sm:flex-row gap-3">
                                <Link
                                    to="/products"
                                    onClick={() => trackClick('Hero: Explore Products')}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#743BFF] hover:bg-[#5B24DB] text-white font-display font-bold text-sm shadow-lg shadow-[#743BFF]/25 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <span>Explore Products</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/customise"
                                    onClick={() => trackClick('Hero: Create Custom')}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#D7FF45] text-[#171717] font-display font-bold text-sm border-2 border-[#171717] transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    <span>Create Something Custom</span>
                                </Link>
                            </div>
                        </Motion.div>

                        {/* Right Studio Collage */}
                        <Motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.65, delay: 0.1 }}
                            className="lg:col-span-7 relative"
                        >
                            {/* Electric purple & neon lime organic backing blobs */}
                            <div className="absolute -top-4 right-6 w-48 h-48 md:w-64 md:h-64 bg-[#743BFF]/25 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl pointer-events-none" />
                            <div className="absolute -bottom-3 left-4 w-36 h-36 bg-[#D7FF45]/55 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-xl pointer-events-none" />

                            <div className="relative rounded-[2rem] overflow-hidden border-2 border-[#171717]/10 studio-shadow-lg bg-[#FAF8F2]">
                                <img
                                    src={`${BASE}images/hero-collage.jpg`}
                                    alt="Parikh Agency custom stationery, mug, t-shirt, cap, notebook and engraved gifts collage"
                                    className="w-full h-auto object-cover block"
                                />
                            </div>

                            {/* Handwritten floating label */}
                            <Motion.div
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                                className="hidden xl:flex flex-col items-center absolute -top-2 -right-3 rotate-6 pointer-events-none"
                            >
                                <span className="font-marker text-base leading-tight text-[#171717] bg-[#FAF8F2]/90 px-3 py-1.5 rounded-xl border border-[#171717]/10 shadow-sm text-center">
                                    Stationery
                                    <br />
                                    Printing · Gifts
                                    <br />
                                    &amp; More!
                                </span>
                                <ArrowDownLeftDoodle className="w-9 h-12 text-[#171717] -mt-1" />
                            </Motion.div>
                        </Motion.div>
                    </div>
                </div>
            </section>

            {/* Torn edge divider */}
            <TornDivider fill="#EFECE4" className="-mb-px opacity-70" />

            {/* =====================================================
                SHOP BY CATEGORY
               ===================================================== */}
            <section id="categories" className="py-10 md:py-12 bg-[#FAF8F2] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col xl:flex-row xl:items-center gap-6">
                        {/* Handwritten section label */}
                        <div className="xl:w-44 shrink-0 flex items-center justify-between xl:flex-col xl:items-start gap-2">
                            <div>
                                <h2 className="font-marker text-3xl leading-[1.05] text-[#171717] -rotate-2">
                                    Shop by
                                    <br />
                                    Category
                                </h2>
                                <CurvedArrowDoodle className="w-16 h-10 text-[#171717] mt-1 hidden xl:block" />
                            </div>
                            <Link
                                to="/products"
                                className="text-xs font-display font-bold text-[#743BFF] hover:underline inline-flex items-center gap-1 xl:hidden"
                            >
                                View All <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>

                        {/* Horizontal scrollable on mobile, 6-col grid on desktop */}
                        <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible flex-1 snap-x snap-mandatory">
                            {CATEGORIES.map((cat, idx) => (
                                <Motion.div
                                    key={cat.title}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ delay: idx * 0.05, duration: 0.35 }}
                                    className="min-w-[168px] sm:min-w-[180px] lg:min-w-0 snap-start"
                                >
                                    <Link
                                        to={
                                            cat.category === 'All'
                                                ? '/products'
                                                : `/products?category=${encodeURIComponent(cat.category)}`
                                        }
                                        onClick={() => trackClick(`Category: ${cat.title}`)}
                                        className={`group flex flex-col justify-between h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${cat.cardClass}`}
                                    >
                                        <div className="aspect-[4/3] w-full overflow-hidden p-2.5 pb-0">
                                            <img
                                                src={cat.image}
                                                alt={cat.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-3.5 flex items-end justify-between gap-2">
                                            <div>
                                                <h3 className="font-display font-bold text-sm leading-tight">
                                                    {cat.title}
                                                </h3>
                                                <p className={`text-xs font-medium mt-0.5 ${cat.subClass}`}>
                                                    {cat.subtitle}
                                                </p>
                                            </div>
                                            <ArrowRight
                                                className={`w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform ${cat.arrowClass}`}
                                            />
                                        </div>
                                    </Link>
                                </Motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                CUSTOMISATION BANNER + TRENDING PRODUCTS
               ===================================================== */}
            <section className="py-6 md:py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                        {/* Left: Dark Customisation Artistic Banner */}
                        <Motion.div
                            initial={{ opacity: 0, x: -16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-5 relative bg-[#171717] text-white rounded-[2rem] p-6 sm:p-8 overflow-hidden flex flex-col justify-between studio-shadow-lg"
                        >
                            {/* Subtle corner doodles */}
                            <HeartDoodle className="w-7 h-7 text-[#743BFF] absolute top-5 right-5 rotate-12 opacity-80" />
                            <StarDoodle className="w-5 h-5 text-[#D7FF45] absolute bottom-6 left-1/2 opacity-60" />

                            <div className="relative z-10">
                                <h2 className="font-marker text-3xl sm:text-4xl leading-[1.06] uppercase -rotate-1">
                                    <span className="block">YOUR DESIGN.</span>
                                    <span className="block text-[#D7FF45]">YOUR STYLE.</span>
                                    <span className="block">YOUR PRODUCT.</span>
                                </h2>
                                <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-xs">
                                    Customise mugs, T-shirts, caps, diaries and more exactly the way you want!
                                </p>
                            </div>

                            {/* Tilted Polaroid Collage */}
                            <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3 my-6">
                                <div className="bg-white p-1.5 pb-4 rounded-md shadow-lg -rotate-6 hover:rotate-0 transition-transform duration-300">
                                    <img
                                        src={`${BASE}images/showcase-mug.jpg`}
                                        alt="Custom mug"
                                        loading="lazy"
                                        className="w-full aspect-square object-cover rounded-sm"
                                    />
                                </div>
                                <div className="bg-white p-1.5 pb-4 rounded-md shadow-lg rotate-2 -translate-y-2 hover:rotate-0 transition-transform duration-300">
                                    <img
                                        src={`${BASE}images/showcase-tee.jpg`}
                                        alt="Custom t-shirt"
                                        loading="lazy"
                                        className="w-full aspect-square object-cover rounded-sm"
                                    />
                                </div>
                                <div className="bg-white p-1.5 pb-4 rounded-md shadow-lg rotate-6 hover:rotate-0 transition-transform duration-300">
                                    <img
                                        src={`${BASE}images/showcase-cap.jpg`}
                                        alt="Custom cap"
                                        loading="lazy"
                                        className="w-full aspect-square object-cover rounded-sm"
                                    />
                                </div>
                            </div>

                            <div className="relative z-10">
                                <Link
                                    to="/customise"
                                    onClick={() => trackClick('Banner: Start Customising')}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D7FF45] hover:bg-[#C2EB2B] text-[#171717] font-display font-bold text-sm uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <span>Start Customising</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </Motion.div>

                        {/* Right: Trending Products (real store data!) */}
                        <div className="lg:col-span-7 flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-4 mb-5">
                                <div className="relative inline-block">
                                    <h2 className="font-marker text-2xl sm:text-3xl text-[#171717] flex items-center gap-2">
                                        <span>Trending Products</span>
                                        <span aria-hidden="true">🔥</span>
                                    </h2>
                                    <span className="block h-2 w-40 bg-[#743BFF]/25 rounded-full -mt-1.5 -rotate-1" />
                                </div>
                                <Link
                                    to="/products"
                                    className="font-display text-sm font-bold text-[#171717] hover:text-[#743BFF] inline-flex items-center gap-1 whitespace-nowrap"
                                >
                                    View All <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>

                            {loadingProducts && trendingProducts.length === 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                                    {[1, 2].map((n) => (
                                        <div
                                            key={n}
                                            className="rounded-3xl bg-[#EFECE4] animate-pulse min-h-[280px]"
                                        />
                                    ))}
                                </div>
                            ) : trendingProducts.length === 0 ? (
                                <div className="rounded-3xl bg-white border border-[#171717]/10 p-10 text-center flex flex-col items-center justify-center flex-1">
                                    <p className="font-display font-bold text-lg text-[#171717]">
                                        New products dropping soon!
                                    </p>
                                    <p className="text-sm text-[#171717]/60 mt-1 mb-5">
                                        Check out custom creations or message us on WhatsApp.
                                    </p>
                                    <Link
                                        to="/customise"
                                        className="px-5 py-2.5 rounded-full bg-[#743BFF] text-white text-sm font-bold"
                                    >
                                        Start Customising
                                    </Link>
                                </div>
                            ) : (
                                <div
                                    className={`grid gap-4 flex-1 ${
                                        trendingProducts.length === 1
                                            ? 'grid-cols-1 sm:grid-cols-2'
                                            : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-2'
                                    }`}
                                >
                                    {trendingProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                    {/* When only 1 real product is in store, fill the companion slot cleanly without inventing fake prices */}
                                    {trendingProducts.length === 1 && (
                                        <Link
                                            to="/customise"
                                            className="group rounded-3xl bg-[#EFECE4] border-2 border-dashed border-[#171717]/20 hover:border-[#743BFF] p-6 flex flex-col items-center justify-center text-center transition-all min-h-[280px]"
                                        >
                                            <div className="w-14 h-14 rounded-2xl bg-[#D7FF45] border border-[#171717]/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Sparkles className="w-7 h-7 text-[#171717]" />
                                            </div>
                                            <h3 className="font-marker text-2xl text-[#171717]">
                                                Create Yours!
                                            </h3>
                                            <p className="text-sm text-[#171717]/70 mt-2 max-w-[220px]">
                                                Personalise mugs, T-shirts, caps, diaries &amp; gifts with your own design.
                                            </p>
                                            <span className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider group-hover:bg-[#743BFF] transition-colors">
                                                Explore Custom <ArrowRight className="w-3.5 h-3.5" />
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                ABOUT + INSTAGRAM SHOWCASE + WHY CHOOSE US + WHATSAPP CTA
               ===================================================== */}
            <section className="py-10 md:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* About Parikh Agency */}
                        <Motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-5 items-start"
                        >
                            <div className="flex-1 space-y-3">
                                <h2 className="font-marker text-3xl leading-[1.05] text-[#171717] -rotate-2">
                                    More Than Just
                                    <br />
                                    a Store.
                                </h2>
                                <p className="text-sm text-[#171717]/75 leading-relaxed">
                                    Parikh Agency is your one-stop creative studio — offering stationery, printing, customisation and personalised gifting solutions.
                                </p>
                                <Link
                                    to="/about"
                                    onClick={() => trackClick('Home: Know More')}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] hover:bg-[#743BFF] text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
                                >
                                    <span>Know More</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                            <div className="w-full sm:w-44 lg:w-full xl:w-44 shrink-0 rounded-2xl overflow-hidden border-2 border-[#171717]/10 studio-shadow -rotate-1 hover:rotate-0 transition-transform duration-300 bg-white">
                                <img
                                    src={shopFrontImg}
                                    alt="Parikh Agency store in Porbandar"
                                    loading="lazy"
                                    className="w-full h-40 object-cover"
                                />
                            </div>
                        </Motion.div>

                        {/* Instagram Showcase */}
                        <Motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: 0.08 }}
                            className="lg:col-span-4 space-y-4"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="font-marker text-2xl sm:text-3xl text-[#171717] flex items-center gap-2">
                                    <span>Made with Creativity.</span>
                                    <Instagram className="w-6 h-6 text-[#FF7545] shrink-0" />
                                </h2>
                            </div>

                            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-2.5">
                                {INSTAGRAM_GALLERY.map((item) => (
                                    <a
                                        key={item.alt}
                                        href={INSTAGRAM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group aspect-square rounded-2xl overflow-hidden border border-[#171717]/10 bg-[#EFECE4] shadow-sm"
                                    >
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </a>
                                ))}
                                <a
                                    href={INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackClick('Home: Follow Instagram')}
                                    className="aspect-square rounded-2xl bg-[#171717] hover:bg-[#743BFF] text-white p-3 flex flex-col items-center justify-center text-center transition-colors shadow-sm"
                                >
                                    <Instagram className="w-6 h-6 text-[#D7FF45] mb-1.5" />
                                    <span className="font-display font-bold text-[11px] uppercase tracking-wider leading-tight">
                                        Follow Us →
                                    </span>
                                </a>
                            </div>
                        </Motion.div>

                        {/* Why Choose Us + WhatsApp Lime CTA */}
                        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                            {/* Feature Pills */}
                            <div className="space-y-2.5">
                                {WHY_CHOOSE_US.map((feat) => {
                                    const Icon = feat.icon;
                                    return (
                                        <div
                                            key={feat.label}
                                            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-[#171717]/10 shadow-sm hover:border-[#743BFF]/40 transition-colors"
                                        >
                                            <Icon className={`w-5 h-5 shrink-0 ${feat.color}`} />
                                            <span className="font-display font-bold text-sm text-[#171717]">
                                                {feat.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Neon Lime WhatsApp Call to Action */}
                            <Motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="relative bg-[#D7FF45] text-[#171717] rounded-[1.75rem] p-5 flex flex-col items-center justify-center text-center border-2 border-[#171717]/10 studio-shadow overflow-hidden"
                            >
                                <BurstLinesDoodle className="w-8 h-8 text-[#171717]/80 absolute top-2 right-2 rotate-12" />
                                <h3 className="font-marker text-2xl leading-[1.08] -rotate-2">
                                    Let&apos;s Create
                                    <br />
                                    Together!
                                </h3>
                                <p className="text-xs font-medium text-[#171717]/75 mt-2 mb-4 max-w-[180px]">
                                    Have an idea? Let&apos;s turn it into something special.
                                </p>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackClick('Home: WhatsApp CTA')}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#171717] hover:bg-[#743BFF] text-white font-display font-bold text-xs transition-colors shadow-md whitespace-nowrap"
                                >
                                    <MessageCircle className="w-4 h-4 text-[#D7FF45] fill-current" />
                                    <span>Chat on WhatsApp</span>
                                </a>
                            </Motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
