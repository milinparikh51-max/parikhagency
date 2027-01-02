import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, MapPin, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import PaymentModal from '../cart/PaymentModal';

const isAddressOutsideGujarat = ({ address, state, pincode }) => {
    const trimmedState = (state || '').trim().toLowerCase();
    const trimmedAddress = (address || '').trim().toLowerCase();
    const trimmedPincode = (pincode || '').trim();

    if (!trimmedState && !trimmedAddress && !trimmedPincode) {
        return false;
    }

    if (trimmedState === 'gujarat' || trimmedState === 'gj') {
        return false;
    }

    if (trimmedState) {
        return true;
    }

    if (/^\d{6}$/.test(trimmedPincode)) {
        return !/^(36|37|38|39)/.test(trimmedPincode);
    }

    if (trimmedAddress.includes('gujarat')) {
        return false;
    }

    const pinInAddress = trimmedAddress.match(/\b(\d{6})\b/);
    if (pinInAddress) {
        return !/^(36|37|38|39)/.test(pinInAddress[1]);
    }

    return Boolean(trimmedAddress);
};

const CartDrawer = () => {
    const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const { placeOrder } = useStore();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    // Optional overrides edited directly inside the cart; falls back to user profile
    const [addressOverride, setAddressOverride] = useState(null);
    const [stateOverride, setStateOverride] = useState(null);
    const [pincodeOverride, setPincodeOverride] = useState(null);

    const deliveryAddress = addressOverride !== null ? addressOverride : (user?.address || '');
    const deliveryState = stateOverride !== null ? stateOverride : (user?.state || '');
    const deliveryPincode = pincodeOverride !== null ? pincodeOverride : (user?.pincode || '');

    const showOutsideGujaratDelivery = useMemo(() => {
        if (cart.length === 0) return false;
        return isAddressOutsideGujarat({
            address: deliveryAddress,
            state: deliveryState,
            pincode: deliveryPincode,
        });
    }, [cart.length, deliveryAddress, deliveryState, deliveryPincode]);

    const shippingCharge = showOutsideGujaratDelivery ? 99 : 0;
    const finalTotal = cartTotal + shippingCharge;

    const handleCheckout = () => {
        if (!user) {
            alert('Please login or register to place an order.');
            setIsCartOpen(false);
            navigate('/login');
            return;
        }
        setIsPaymentModalOpen(true);
    };

    const handlePaymentSuccess = (paymentDetails) => {
        const formattedAddress = [deliveryAddress, deliveryState, deliveryPincode]
            .map((part) => (part || '').trim())
            .filter(Boolean)
            .join(', ');

        placeOrder(
            cart,
            {
                name: user?.name || 'Guest User',
                email: user?.email || 'guest@example.com',
                address: formattedAddress || 'Not provided',
                phone: user?.phone || 'No phone',
                shippingCharge,
                subtotal: cartTotal,
                total: finalTotal,
            },
            {
                ...paymentDetails,
                amount: finalTotal,
            }
        );

        alert(`Order placed successfully! Total: ₹${finalTotal.toLocaleString('en-IN')}`);
        clearCart();
        setAddressOverride(null);
        setStateOverride(null);
        setPincodeOverride(null);
        setIsCartOpen(false);
        setIsPaymentModalOpen(false);
    };

    return (
        <>
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <Motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                        />
                        <Motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
                            className="fixed right-0 inset-y-0 w-full max-w-md bg-[#FAF8F2] shadow-2xl z-[70] flex flex-col border-l border-[#171717]/10"
                        >
                            <div
                                className="p-6 pt-safe flex justify-between items-center border-b border-[#171717]/10 bg-white"
                                style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}
                            >
                                <h2 className="font-display text-xl font-bold flex items-center gap-2 text-[#171717]">
                                    <ShoppingBag className="w-5 h-5 text-[#743BFF]" /> Your Cart
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => setIsCartOpen(false)}
                                    aria-label="Close cart"
                                    className="p-2 hover:bg-[#EFECE4] rounded-full transition-colors text-[#171717] cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-grow overflow-y-auto overscroll-contain p-6 space-y-6">
                                {cart.length === 0 ? (
                                    <div className="text-center py-20 text-[#171717]/60">
                                        <p className="font-medium">Your cart is empty.</p>
                                        <button
                                            type="button"
                                            onClick={() => setIsCartOpen(false)}
                                            className="mt-4 text-[#743BFF] font-bold hover:underline cursor-pointer"
                                        >
                                            Continue Shopping
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="space-y-4">
                                            {cart.map((item) => (
                                                <div
                                                    key={item.cartId}
                                                    className="flex gap-4 bg-white p-3 rounded-2xl border border-[#171717]/10 shadow-sm"
                                                >
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-20 h-20 object-cover rounded-xl bg-[#EFECE4] shrink-0"
                                                    />
                                                    <div className="flex-grow min-w-0">
                                                        <h3 className="font-display font-bold text-[#171717] line-clamp-1">
                                                            {item.name}
                                                        </h3>
                                                        {item.customization?.text && (
                                                            <p className="text-xs text-[#171717]/60 mt-1 truncate">
                                                                Custom: &ldquo;{item.customization.text}&rdquo; ({item.customization.color})
                                                            </p>
                                                        )}
                                                        <div className="flex justify-between items-center mt-2 gap-2">
                                                            <div className="flex items-center gap-2">
                                                                <div className="inline-flex items-center rounded-full border border-[#171717]/15 bg-[#FAF8F2]">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            item.quantity > 1
                                                                                ? updateQuantity(item.cartId, item.quantity - 1)
                                                                                : removeFromCart(item.cartId)
                                                                        }
                                                                        aria-label={`Decrease quantity of ${item.name}`}
                                                                        className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#EFECE4] text-[#171717] cursor-pointer"
                                                                    >
                                                                        <Minus className="w-3.5 h-3.5" />
                                                                    </button>
                                                                    <span className="min-w-[1.5rem] text-center text-xs font-bold text-[#171717]">
                                                                        {item.quantity}
                                                                    </span>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                                                        aria-label={`Increase quantity of ${item.name}`}
                                                                        className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#EFECE4] text-[#171717] cursor-pointer"
                                                                    >
                                                                        <Plus className="w-3.5 h-3.5" />
                                                                    </button>
                                                                </div>
                                                                <span className="font-display font-bold text-sm text-[#743BFF]">
                                                                    ₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}
                                                                </span>
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() => removeFromCart(item.cartId)}
                                                                aria-label={`Remove ${item.name}`}
                                                                className="text-red-500 hover:text-red-600 p-1.5 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Delivery Address Input */}
                                        <div className="bg-white rounded-2xl border border-[#171717]/10 p-4 space-y-3 shadow-sm">
                                            <label className="font-display text-xs font-bold uppercase tracking-wider text-[#171717] flex items-center gap-1.5">
                                                <MapPin className="w-4 h-4 text-[#743BFF]" />
                                                Delivery Address
                                            </label>
                                            <input
                                                type="text"
                                                value={deliveryAddress}
                                                onChange={(e) => setAddressOverride(e.target.value)}
                                                placeholder="House no., street, city..."
                                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] placeholder-[#171717]/40 focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                                            />
                                            <div className="grid grid-cols-2 gap-2.5">
                                                <input
                                                    type="text"
                                                    value={deliveryState}
                                                    onChange={(e) => setStateOverride(e.target.value)}
                                                    placeholder="State (e.g. Gujarat)"
                                                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] placeholder-[#171717]/40 focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                                                />
                                                <input
                                                    type="text"
                                                    inputMode="numeric"
                                                    maxLength="6"
                                                    value={deliveryPincode}
                                                    onChange={(e) =>
                                                        setPincodeOverride(e.target.value.replace(/\D/g, ''))
                                                    }
                                                    placeholder="PIN Code"
                                                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#171717]/15 bg-[#FAF8F2] text-[#171717] placeholder-[#171717]/40 focus:outline-none focus:border-[#743BFF] text-base md:text-sm"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="p-6 pb-safe border-t border-[#171717]/10 bg-white">
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm text-[#171717]/70">
                                        <span>Subtotal</span>
                                        <span className="font-semibold text-[#171717]">
                                            ₹{cartTotal.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    {showOutsideGujaratDelivery && (
                                        <div className="flex justify-between text-sm text-[#171717]/80">
                                            <span>Delivery (Outside Gujarat)</span>
                                            <span className="font-bold text-[#FF7545]">₹99</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-display text-lg font-bold text-[#171717] border-t border-[#171717]/10 pt-2">
                                        <span>Total</span>
                                        <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    disabled={cart.length === 0}
                                    className="w-full py-3.5 bg-[#743BFF] text-white rounded-full font-display font-bold text-base hover:bg-[#5B24DB] transition-all shadow-lg shadow-[#743BFF]/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                    onClick={handleCheckout}
                                >
                                    Checkout Now
                                </button>
                            </div>
                        </Motion.div>
                    </>
                )}
            </AnimatePresence>

            <PaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                totalAmount={finalTotal}
                onConfirmPayment={handlePaymentSuccess}
            />
        </>
    );
};

export default CartDrawer;
