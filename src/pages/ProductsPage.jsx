import React, { useMemo } from 'react';
import { useLocation, useSearchParams, Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, X } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { useStore } from '../context/StoreContext';

const CATEGORIES = ['All', 'Pens', 'Mugs', 'Apparel', 'Stationery', 'Accessories'];

const matchesCategory = (productCategory, selectedCategory) => {
    if (selectedCategory === 'All') return true;
    const prod = (productCategory || '').trim().toLowerCase();
    const sel = selectedCategory.trim().toLowerCase();
    if (prod === sel) return true;
    // Match singular/plural variants edited in pgAdmin (e.g. "PEN" -> "Pens", "MUG" -> "Mugs")
    return prod === sel.replace(/s$/, '') || `${prod}s` === sel;
};

const ProductsPage = () => {
    const { products, loadingProducts } = useStore();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();

    const activeCategory = searchParams.get('category') || location.state?.category || 'All';
    const query = searchParams.get('q') || '';

    const setActiveCategory = (cat) => {
        const next = new URLSearchParams(searchParams);
        if (cat === 'All') {
            next.delete('category');
        } else {
            next.set('category', cat);
        }
        setSearchParams(next);
    };

    const clearQuery = () => {
        const next = new URLSearchParams(searchParams);
        next.delete('q');
        setSearchParams(next);
    };

    const filteredProducts = useMemo(() => {
        const q = query.trim().toLowerCase();
        return products.filter((p) => {
            const matchesCat = matchesCategory(p.category, activeCategory);
            const matchesQuery =
                !q ||
                p.name?.toLowerCase().includes(q) ||
                p.category?.toLowerCase().includes(q) ||
                p.description?.toLowerCase().includes(q);
            return matchesCat && matchesQuery;
        });
    }, [products, activeCategory, query]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <Motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <span className="inline-block font-display text-xs font-bold uppercase tracking-[0.2em] text-[#743BFF] bg-[#743BFF]/10 px-3 py-1 rounded-full mb-3">
                        Creative Collection
                    </span>
                    <h1 className="font-marker text-4xl sm:text-5xl text-[#171717] -rotate-1 origin-left">
                        Explore Our <span className="text-[#743BFF]">Shop</span>
                    </h1>
                    <p className="text-[#171717]/70 font-medium mt-2 max-w-lg">
                        Creative stationery, personalised gifts, premium printing &amp; custom-made essentials.
                    </p>
                </Motion.div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-display font-bold whitespace-nowrap transition-all cursor-pointer border ${
                                activeCategory === cat
                                    ? 'bg-[#743BFF] text-white border-[#743BFF] shadow-md shadow-[#743BFF]/25'
                                    : 'bg-white text-[#171717] border-[#171717]/15 hover:border-[#743BFF] hover:text-[#743BFF]'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Active Search Indicator */}
            {query && (
                <div className="flex items-center gap-2 mb-6">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D7FF45] text-[#171717] text-xs font-bold border border-[#171717]/15">
                        <Search className="w-3.5 h-3.5" />
                        Showing results for &ldquo;{query}&rdquo;
                        <button
                            type="button"
                            onClick={clearQuery}
                            aria-label="Clear search"
                            className="ml-1 hover:text-[#743BFF] cursor-pointer"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </span>
                </div>
            )}

            {/* Grid */}
            {loadingProducts && filteredProducts.length === 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((n) => (
                        <div key={n} className="rounded-3xl bg-[#EFECE4] animate-pulse aspect-[3/4]" />
                    ))}
                </div>
            ) : filteredProducts.length > 0 ? (
                <Motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
                            <Motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.92 }}
                                transition={{ duration: 0.25 }}
                            >
                                <ProductCard product={product} />
                            </Motion.div>
                        ))}
                    </AnimatePresence>
                </Motion.div>
            ) : (
                <div className="rounded-3xl bg-white border border-[#171717]/10 p-12 text-center max-w-lg mx-auto shadow-sm">
                    <div className="w-14 h-14 rounded-2xl bg-[#D7FF45] mx-auto flex items-center justify-center mb-4">
                        <Sparkles className="w-7 h-7 text-[#171717]" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#171717]">
                        No products found in this category
                    </h2>
                    <p className="text-sm text-[#171717]/65 mt-2 mb-6">
                        Try another category or create something custom with us!
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveCategory('All');
                                setSearchParams({});
                            }}
                            className="px-5 py-2.5 rounded-full bg-[#171717] text-white text-sm font-bold cursor-pointer"
                        >
                            Show All Products
                        </button>
                        <Link
                            to="/customise"
                            className="px-5 py-2.5 rounded-full bg-[#743BFF] text-white text-sm font-bold"
                        >
                            Start Customising
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductsPage;
