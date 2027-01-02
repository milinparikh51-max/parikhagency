import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const getWishlist = () => {
    try {
        const raw = localStorage.getItem('parikh-wishlist');
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [liked, setLiked] = useState(() => getWishlist().includes(String(product.id)));

    const toggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const current = getWishlist().map(String);
        const id = String(product.id);
        const next = current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id];
        setLiked(!liked);
        try {
            localStorage.setItem('parikh-wishlist', JSON.stringify(next));
        } catch {
            // ignore storage limits (e.g. iOS Safari Private Browsing)
        }
    };

    const price = Number(product.price) || 0;
    const mrp = Number(product.mrp) || 0;
    const hasDiscount = mrp > price;
    const discountPercent = hasDiscount
        ? Math.round(((mrp - price) / mrp) * 100)
        : 0;

    return (
        <Motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="group bg-white rounded-3xl border border-[#171717]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
        >
            <Link to={`/products/${product.id}`} className="block relative flex-shrink-0">
                <div className="relative aspect-square overflow-hidden bg-[#EFECE4]">
                    <img
                        src={product.image || `${import.meta.env.BASE_URL}images/showcase-mug.jpg`}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {hasDiscount && (
                            <span className="px-2.5 py-1 rounded-full bg-[#FF7545] text-white text-[11px] font-bold shadow-sm">
                                -{discountPercent}%
                            </span>
                        )}
                        {product.isNew && (
                            <span className="px-2.5 py-1 rounded-full bg-[#D7FF45] text-[#171717] text-[11px] font-bold border border-[#171717]/15">
                                NEW
                            </span>
                        )}
                    </div>

                    {/* Wishlist button */}
                    <button
                        type="button"
                        onClick={toggleWishlist}
                        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm border transition-all cursor-pointer ${
                            liked
                                ? 'bg-[#FF7545] text-white border-[#FF7545]'
                                : 'bg-white/90 text-[#171717] border-[#171717]/10 hover:border-[#743BFF] hover:text-[#743BFF]'
                        }`}
                    >
                        <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    </button>
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/products/${product.id}`} className="block mb-3 flex-grow">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#743BFF] mb-1">
                        {product.category}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#171717] line-clamp-1 group-hover:text-[#743BFF] transition-colors">
                        {product.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="font-display font-bold text-lg text-[#171717]">
                            ₹{Number(product.price).toLocaleString('en-IN')}
                        </span>
                        {hasDiscount && (
                            <span className="text-xs text-[#171717]/45 line-through">
                                ₹{Number(product.mrp).toLocaleString('en-IN')}
                            </span>
                        )}
                    </div>
                </Link>

                <button
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addToCart(product);
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-[#743BFF] hover:bg-[#5B24DB] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-md shadow-[#743BFF]/20"
                >
                    <ShoppingCart className="w-4 h-4 shrink-0" />
                    <span>Add to Cart</span>
                </button>
            </div>
        </Motion.div>
    );
};

export default ProductCard;
