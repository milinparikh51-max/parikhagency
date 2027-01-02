import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Star, Truck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, loadingProducts } = useStore();
    const { addToCart } = useCart();
    const product = products.find((p) => String(p.id) === String(id));
    const loading = loadingProducts;
    const [customText, setCustomText] = useState('');
    const [selectedColor] = useState('Standard');
    const [activeImage, setActiveImage] = useState('');
    const [pincode, setPincode] = useState('');
    const [deliveryStatus, setDeliveryStatus] = useState(null);

    const checkDelivery = () => {
        if (pincode.length !== 6 || isNaN(pincode)) {
            setDeliveryStatus({
                success: false,
                message: 'Please enter a valid 6-digit PIN code',
            });
            return;
        }
        const isGujarat = /^(36|37|38|39)/.test(pincode);
        setDeliveryStatus({
            success: true,
            message: isGujarat
                ? 'Free Delivery available for Gujarat State!'
                : 'Delivery available (₹99 shipping charges apply outside Gujarat)',
        });
    };

    const productImages =
        product?.images && product.images.length > 0
            ? product.images
            : product?.image
            ? [product.image]
            : [];

    const currentImage =
        activeImage && productImages.includes(activeImage)
            ? activeImage
            : product?.image ||
              productImages[0] ||
              `${import.meta.env.BASE_URL}images/showcase-mug.jpg`;

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <p className="font-display font-bold text-[#171717]/60">Loading product...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-xl mx-auto px-4 py-20 text-center">
                <h2 className="font-marker text-3xl text-[#171717] mb-3">Product Not Found</h2>
                <p className="text-sm text-[#171717]/65 mb-6">
                    This item may have been removed or moved.
                </p>
                <button
                    type="button"
                    onClick={() => navigate('/products')}
                    className="px-6 py-3 rounded-full bg-[#743BFF] text-white font-display font-bold text-sm cursor-pointer"
                >
                    Back to Shop
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, customText ? { text: customText, color: selectedColor } : null);
    };

    const price = Number(product.price) || 0;
    const mrp = Number(product.mrp) || 0;
    const hasDiscount = mrp > price;
    const discountPercent = hasDiscount
        ? Math.round(((mrp - price) / mrp) * 100)
        : 0;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <button
                type="button"
                onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/products'))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#171717]/15 text-sm font-bold text-[#171717] hover:border-[#743BFF] hover:text-[#743BFF] mb-8 transition-colors cursor-pointer"
            >
                <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-start">
                {/* Image Section */}
                <Motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col gap-4"
                >
                    <div className="bg-white rounded-[2rem] p-6 sm:p-10 flex items-center justify-center relative min-h-[340px] sm:min-h-[440px] border border-[#171717]/10 studio-shadow overflow-hidden">
                        {hasDiscount && (
                            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FF7545] text-white text-xs font-bold shadow-sm">
                                Save {discountPercent}%
                            </span>
                        )}
                        <img
                            src={currentImage}
                            alt={product.name}
                            className="max-w-full max-h-[380px] object-contain hover:scale-105 transition-transform duration-500"
                        />
                        {customText && (
                            <Motion.div
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl sm:text-3xl font-marker text-[#171717] bg-[#D7FF45]/90 px-3 py-1 rounded-lg pointer-events-none shadow"
                            >
                                {customText}
                            </Motion.div>
                        )}
                    </div>

                    {productImages.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
                            {productImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveImage(img)}
                                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 bg-white cursor-pointer ${
                                        currentImage === img
                                            ? 'border-[#743BFF] shadow-md'
                                            : 'border-[#171717]/10 hover:border-[#743BFF]/50'
                                    }`}
                                >
                                    <img
                                        src={img}
                                        alt={`${product.name} view ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </Motion.div>

                {/* Details Section */}
                <Motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#743BFF]/10 text-[#743BFF]">
                                {product.category}
                            </span>
                            <span
                                className={`text-xs font-bold px-3 py-1 rounded-full border ${
                                    product.customisable === 'can not customised'
                                        ? 'bg-[#EFECE4] text-[#171717]/70 border-[#171717]/10'
                                        : 'bg-[#D7FF45] text-[#171717] border-[#171717]/15'
                                }`}
                            >
                                {product.customisable === 'can not customised'
                                    ? 'Ready-to-Ship'
                                    : 'Customisable'}
                            </span>
                        </div>

                        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-wrap items-center gap-3 mt-4">
                            <span className="font-display text-3xl font-bold text-[#171717]">
                                ₹{Number(product.price).toLocaleString('en-IN')}
                            </span>
                            {hasDiscount && (
                                <span className="text-lg line-through text-[#171717]/40">
                                    ₹{Number(product.mrp).toLocaleString('en-IN')}
                                </span>
                            )}
                            <div className="flex items-center gap-0.5 text-[#FF7545] ml-1">
                                {[1, 2, 3, 4].map((i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                                <Star className="w-4 h-4 text-[#171717]/20" />
                                <span className="text-xs font-semibold text-[#171717]/55 ml-1">
                                    (4.0)
                                </span>
                            </div>
                        </div>

                        <p className="mt-5 text-[#171717]/75 text-base leading-relaxed">
                            {product.description ||
                                'Experience premium quality with this thoughtfully crafted item from Parikh Agency.'}
                        </p>
                    </div>

                    {/* Delivery Options */}
                    <div className="bg-white rounded-3xl border border-[#171717]/10 p-5 space-y-4 shadow-sm">
                        <h3 className="font-display text-sm font-bold text-[#171717] uppercase tracking-wider flex items-center gap-2">
                            <Truck className="w-4 h-4 text-[#743BFF]" />
                            Delivery Options
                        </h3>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength="6"
                                placeholder="Enter 6-digit PIN code"
                                value={pincode}
                                onChange={(e) => {
                                    setPincode(e.target.value.replace(/\D/g, ''));
                                    setDeliveryStatus(null);
                                }}
                                className="flex-grow px-4 py-2.5 rounded-full border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                            />
                            <button
                                type="button"
                                onClick={checkDelivery}
                                className="px-5 py-2.5 bg-[#171717] hover:bg-[#743BFF] text-white rounded-full font-display font-bold text-sm transition-colors cursor-pointer"
                            >
                                Check
                            </button>
                        </div>
                        {deliveryStatus ? (
                            <p
                                className={`text-sm font-semibold ${
                                    deliveryStatus.success ? 'text-emerald-700' : 'text-red-600'
                                }`}
                            >
                                {deliveryStatus.success ? '✓ ' : '✗ '}
                                {deliveryStatus.message}
                            </p>
                        ) : (
                            <p className="text-xs text-[#171717]/55">
                                Free delivery in Gujarat · ₹99 outside Gujarat · 100% original products.
                            </p>
                        )}
                    </div>

                    {/* Optional Customization */}
                    {product.customisable !== 'can not customised' && (
                        <div className="bg-[#D7FF45]/35 rounded-3xl border border-[#171717]/15 p-5 space-y-3">
                            <h3 className="font-display font-bold text-[#171717] flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-[#743BFF]" />
                                Personalise It
                            </h3>
                            <input
                                type="text"
                                placeholder="Enter custom name or text..."
                                value={customText}
                                onChange={(e) => setCustomText(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-full border border-[#171717]/15 bg-white text-[#171717] focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                            />
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="w-full py-4 px-6 rounded-full bg-[#743BFF] hover:bg-[#5B24DB] text-white font-display font-bold text-base shadow-lg shadow-[#743BFF]/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                    </button>
                </Motion.div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
