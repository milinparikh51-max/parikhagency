import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Upload, X, MessageCircle, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';

const FONTS = [
    { name: 'Modern', value: 'font-sans' },
    { name: 'Display', value: 'font-display' },
    { name: 'Marker', value: 'font-marker' },
];

const COLORS = [
    { name: 'Black', value: 'text-[#171717]', swatch: '#171717' },
    { name: 'Purple', value: 'text-[#743BFF]', swatch: '#743BFF' },
    { name: 'Orange', value: 'text-[#FF7545]', swatch: '#FF7545' },
    { name: 'White', value: 'text-white', swatch: '#FFFFFF' },
];

const WHATSAPP_URL = 'https://wa.me/916357533557';

const CustomisePage = () => {
    const { addToCart } = useCart();
    const { products, loadingProducts } = useStore();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const customizableProducts = products.filter((p) => p.customisable !== 'can not customised');
    const [pickedProduct, setSelectedProduct] = useState(null);
    const selectedProduct = pickedProduct || customizableProducts[0] || null;
    const [customText, setCustomText] = useState('');
    const [customImage, setCustomImage] = useState(null);
    const [selectedFont, setSelectedFont] = useState(FONTS[0].value);
    const [selectedColor, setSelectedColor] = useState(COLORS[0].value);

    const handleAddToCart = () => {
        if (!selectedProduct) return;
        addToCart(selectedProduct, {
            text: customText,
            image: customImage,
            font: selectedFont,
            color: selectedColor,
        });
        setCustomText('');
        setCustomImage(null);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => setCustomImage(reader.result);
        reader.readAsDataURL(file);
    };

    if (loadingProducts && !selectedProduct) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-20 text-center text-[#171717]/60 font-display font-bold">
                Loading custom studio...
            </div>
        );
    }

    if (!selectedProduct) {
        return (
            <div className="max-w-xl mx-auto px-4 py-16 text-center">
                <div className="bg-[#171717] text-white rounded-[2rem] p-8 sm:p-10 studio-shadow-lg space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#D7FF45] text-[#171717] flex items-center justify-center mx-auto">
                        <Sparkles className="w-7 h-7" />
                    </div>
                    <h1 className="font-marker text-3xl text-[#D7FF45]">Custom Studio</h1>
                    <p className="text-sm text-white/75 leading-relaxed">
                        Send us your photo, logo, or text idea on WhatsApp and we&apos;ll craft your custom mug, T-shirt, cap, diary, or engraved gift!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D7FF45] text-[#171717] font-display font-bold text-sm"
                        >
                            <MessageCircle className="w-4 h-4 fill-current" />
                            Send Design on WhatsApp
                        </a>
                        <Link
                            to="/products"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-display font-bold text-sm"
                        >
                            Explore Shop
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const allowText = !['Mugs', 'Apparel'].includes(selectedProduct.category);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
            <button
                type="button"
                onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#171717]/15 text-sm font-bold text-[#171717] hover:border-[#743BFF] hover:text-[#743BFF] mb-6 transition-colors cursor-pointer"
            >
                <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <div className="text-center mb-10">
                <h1 className="font-marker text-4xl sm:text-5xl text-[#171717] -rotate-1">
                    Design <span className="text-[#743BFF]">Your Own</span>
                </h1>
                <p className="text-[#171717]/70 font-medium mt-2">
                    Pick a base product, upload your design or add text, and preview it live.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Preview */}
                <div className="relative rounded-[2rem] overflow-hidden studio-shadow bg-white border border-[#171717]/10 h-[380px] sm:h-[480px] flex items-center justify-center">
                    <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    {customImage && (
                        <Motion.div
                            drag
                            dragConstraints={{ left: -120, right: 120, top: -120, bottom: 120 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 cursor-move touch-none"
                        >
                            <img src={customImage} alt="Custom upload" className="w-32 h-32 object-contain pointer-events-none" />
                            <button
                                type="button"
                                onClick={() => setCustomImage(null)}
                                aria-label="Remove uploaded image"
                                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#171717] text-white flex items-center justify-center"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </Motion.div>
                    )}
                    {allowText && customText && (
                        <span
                            className={`relative z-20 text-2xl sm:text-4xl font-bold px-4 py-1 drop-shadow-md ${selectedFont} ${selectedColor}`}
                        >
                            {customText}
                        </span>
                    )}
                </div>

                {/* Controls */}
                <div className="bg-white rounded-[2rem] border border-[#171717]/10 p-6 sm:p-8 studio-shadow space-y-6">
                    <div>
                        <label className="block font-display text-sm font-bold text-[#171717] mb-3">
                            Choose Product
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-52 overflow-y-auto pr-1">
                            {customizableProducts.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setSelectedProduct(item)}
                                    className={`rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                                        selectedProduct.id === item.id
                                            ? 'border-[#743BFF] shadow-md'
                                            : 'border-[#171717]/10 hover:border-[#743BFF]/40'
                                    }`}
                                >
                                    <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block font-display text-sm font-bold text-[#171717] mb-2">
                            Upload Artwork / Photo
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full py-3 rounded-full border-2 border-dashed border-[#743BFF]/50 bg-[#FAF8F2] hover:bg-[#743BFF]/5 text-[#743BFF] font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                            <Upload className="w-4 h-4" />
                            Upload Image
                        </button>
                    </div>

                    {allowText && (
                        <>
                            <div>
                                <label className="block font-display text-sm font-bold text-[#171717] mb-2">
                                    Custom Text
                                </label>
                                <input
                                    type="text"
                                    value={customText}
                                    onChange={(e) => setCustomText(e.target.value)}
                                    placeholder="Enter text..."
                                    className="w-full px-4 py-2.5 rounded-full border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-display text-sm font-bold text-[#171717] mb-2">
                                        Font
                                    </label>
                                    <select
                                        value={selectedFont}
                                        onChange={(e) => setSelectedFont(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-full border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] text-base md:text-sm"
                                    >
                                        {FONTS.map((f) => (
                                            <option key={f.value} value={f.value}>
                                                {f.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block font-display text-sm font-bold text-[#171717] mb-2">
                                        Color
                                    </label>
                                    <div className="flex items-center gap-2 pt-1.5">
                                        {COLORS.map((c) => (
                                            <button
                                                key={c.value}
                                                type="button"
                                                aria-label={c.name}
                                                onClick={() => setSelectedColor(c.value)}
                                                className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                                                    selectedColor === c.value
                                                        ? 'border-[#743BFF] scale-110'
                                                        : 'border-[#171717]/20'
                                                }`}
                                                style={{ backgroundColor: c.swatch }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="w-full py-4 rounded-full bg-[#743BFF] hover:bg-[#5B24DB] text-white font-display font-bold text-base shadow-lg shadow-[#743BFF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Add Custom Item — ₹{Number(selectedProduct.price).toLocaleString('en-IN')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomisePage;
