import React, { createContext, useContext, useState, useEffect } from 'react';
import postgresCatalog from '../data/postgresCatalog.json';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

const safeGetItem = (key) => {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
};

const safeSetItem = (key, value) => {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(`Could not save "${key}" to localStorage:`, error);
    }
};

const getApiUrl = () => {
    if (import.meta.env.VITE_API_URL) {
        return import.meta.env.VITE_API_URL;
    }
    const customUrl = safeGetItem('custom_api_url');
    if (customUrl) {
        return customUrl;
    }
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.match(/^\d+\.\d+\.\d+\.\d+$/)) {
        return `http://${hostname}:5000/api`;
    }
    // Fallback for production deployment (e.g. Render, Railway). 
    // Replace this placeholder with your actual deployed backend URL when ready.
    return 'https://YOUR_DEPLOYED_BACKEND_URL.onrender.com/api';
};

const API_URL = getApiUrl();


const resolveProductAsset = (src) => {
    if (!src || typeof src !== 'string') return '';
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:') || src.startsWith('/')) {
        return src;
    }
    return `${import.meta.env.BASE_URL}${src}`;
};

const normalizeProduct = (p) => {
    const mainImage = resolveProductAsset(p.image);
    const rawImages = Array.isArray(p.images) && p.images.length > 0
        ? p.images.map(resolveProductAsset).filter(Boolean)
        : (mainImage ? [mainImage] : []);
    return {
        ...p,
        category: (p.category || '').trim(),
        mrp: typeof p.mrp === 'number' ? p.mrp : p.price,
        customisable: p.customisable || 'can customise',
        image: mainImage || rawImages[0] || '',
        images: rawImages
    };
};

// Exact snapshot synced from PostgreSQL (parikh_agency.products) via `node server/syncCatalog.js`
const INITIAL_PRODUCTS = postgresCatalog.map(normalizeProduct);

// Bump this version whenever postgresCatalog.json is re-synced so old cached items are cleared on iOS & Android
const CATALOG_SYNC_KEY = 'parikh-catalog-sync-version';
const CATALOG_SYNC_VERSION = 'pg-v5-2-products';

const DEFAULT_LINK_CLICKS = {
    'Main URL Visits (Homepage Loads)': 0
};

export const StoreProvider = ({ children }) => {
    // --- Products State ---
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const loadLocalProducts = () => {
        try {
            const currentSyncVersion = safeGetItem(CATALOG_SYNC_KEY);
            if (currentSyncVersion !== CATALOG_SYNC_VERSION) {
                // Replace stale old cached catalog so iOS & Android show the exact PostgreSQL products
                safeSetItem(CATALOG_SYNC_KEY, CATALOG_SYNC_VERSION);
                safeSetItem('parikh-products', JSON.stringify(INITIAL_PRODUCTS));
                setProducts(INITIAL_PRODUCTS);
                return;
            }
            const localData = safeGetItem('parikh-products');
            if (localData) {
                const parsed = JSON.parse(localData);
                if (Array.isArray(parsed)) {
                    setProducts(parsed.map(normalizeProduct));
                    return;
                }
            }
            safeSetItem('parikh-products', JSON.stringify(INITIAL_PRODUCTS));
            setProducts(INITIAL_PRODUCTS);
        } catch {
            setProducts(INITIAL_PRODUCTS);
        }
    };

    const loadLocalOrders = () => {
        try {
            const localData = localStorage.getItem('parikh-orders');
            if (localData) {
                const parsed = JSON.parse(localData);
                if (Array.isArray(parsed)) {
                    setOrders(parsed);
                    return;
                }
            }
            setOrders([]);
        } catch {
            setOrders([]);
        }
    };

    useEffect(() => {
        const isPlaceholderApi = API_URL.includes('YOUR_DEPLOYED_BACKEND_URL');

        const fetchProducts = async () => {
            if (isPlaceholderApi) {
                loadLocalProducts();
                setLoadingProducts(false);
                return;
            }
            try {
                const response = await fetch(`${API_URL}/products`);
                if (response.ok) {
                    const data = await response.json();
                    const normalized = data.map(p => ({
                        ...p,
                        mrp: typeof p.mrp === 'number' ? p.mrp : p.price,
                        customisable: p.customisable || 'can customise',
                        images: p.images && p.images.length > 0 ? p.images : (p.image ? [p.image] : [])
                    }));
                    setProducts(normalized);
                    safeSetItem('parikh-products', JSON.stringify(normalized));
                } else {
                    console.warn("API response not ok, using localStorage fallback");
                    loadLocalProducts();
                }
            } catch (error) {
                console.warn("Could not connect to backend API, using localStorage fallback:", error);
                loadLocalProducts();
            } finally {
                setLoadingProducts(false);
            }
        };

        const fetchOrders = async () => {
            if (isPlaceholderApi) {
                loadLocalOrders();
                setLoadingOrders(false);
                return;
            }
            try {
                const response = await fetch(`${API_URL}/orders`);
                if (response.ok) {
                    const data = await response.json();
                    setOrders(data);
                    safeSetItem('parikh-orders', JSON.stringify(data));
                } else {
                    console.warn("API response not ok for orders, using localStorage fallback");
                    loadLocalOrders();
                }
            } catch (error) {
                console.warn("Could not connect to backend API for orders, using localStorage fallback:", error);
                loadLocalOrders();
            } finally {
                setLoadingOrders(false);
            }
        };

        fetchProducts();
        fetchOrders();
    }, []);

    const addProduct = async (product) => {
        const newProduct = { ...product, id: Date.now() + Math.random() };
        // Optimistic update
        setProducts(prev => {
            const updated = [...prev, newProduct];
            safeSetItem('parikh-products', JSON.stringify(updated));
            return updated;
        });

        try {
            const response = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newProduct)
            });
            if (response.ok) {
                const savedProduct = await response.json();
                setProducts(prev => {
                    const updated = prev.map(p => p.id === newProduct.id ? savedProduct : p);
                    safeSetItem('parikh-products', JSON.stringify(updated));
                    return updated;
                });
            }
        } catch (error) {
            console.error("Error adding product to backend:", error);
        }
    };

    const updateProduct = async (id, updatedData) => {
        setProducts(prev => {
            const updated = prev.map(p => p.id === id ? { ...p, ...updatedData } : p);
            safeSetItem('parikh-products', JSON.stringify(updated));
            return updated;
        });

        try {
            await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedData)
            });
        } catch (error) {
            console.error("Error updating product in backend:", error);
        }
    };

    const deleteProduct = async (id) => {
        setProducts(prev => {
            const updated = prev.filter(p => p.id !== id);
            safeSetItem('parikh-products', JSON.stringify(updated));
            return updated;
        });

        try {
            await fetch(`${API_URL}/products/${id}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error("Error deleting product from backend:", error);
        }
    };

    // --- Orders State ---
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);

    const placeOrder = async (cartItems, customerDetails, paymentDetails = {}) => {
        const newOrder = {
            id: `ORD-${Date.now()}`,
            items: cartItems.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image,
                customization: item.customization || null
            })),
            customer: {
                name: customerDetails.name,
                email: customerDetails.email,
                address: customerDetails.address,
                phone: customerDetails.phone
            },
            total: customerDetails.total || cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0),
            status: 'Pending',
            date: new Date().toISOString()
        };

        // Optimistic update
        setOrders(prev => {
            const updated = [newOrder, ...prev];
            safeSetItem('parikh-orders', JSON.stringify(updated));
            return updated;
        });

        try {
            const response = await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newOrder)
            });
            if (response.ok) {
                const savedOrder = await response.json();
                setOrders(prev => {
                    const updated = prev.map(o => o.id === newOrder.id ? savedOrder : o);
                    safeSetItem('parikh-orders', JSON.stringify(updated));
                    return updated;
                });
                return savedOrder;
            }
        } catch (error) {
            console.error("Error adding order to backend:", error);
        }
        return newOrder;
    };

    const updateOrderStatus = async (orderId, status) => {
        setOrders(prev => {
            const updated = prev.map(o => o.id === orderId ? { ...o, status } : o);
            safeSetItem('parikh-orders', JSON.stringify(updated));
            return updated;
        });

        try {
            await fetch(`${API_URL}/orders/${orderId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status })
            });
        } catch (error) {
            console.error("Error updating order status in backend:", error);
        }
    };

    const cancelOrder = async (orderId, reason) => {
        setOrders(prev => {
            const updated = prev.map(o => o.id === orderId ? { ...o, status: 'Cancelled', cancellationReason: reason } : o);
            safeSetItem('parikh-orders', JSON.stringify(updated));
            return updated;
        });

        try {
            await fetch(`${API_URL}/orders/${orderId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: 'Cancelled', cancellationReason: reason })
            });
        } catch (error) {
            console.error("Error cancelling order in backend:", error);
        }
    };

    const deleteOrder = async (orderId) => {
        setOrders(prev => {
            const updated = prev.filter(o => o.id !== orderId);
            safeSetItem('parikh-orders', JSON.stringify(updated));
            return updated;
        });

        try {
            await fetch(`${API_URL}/orders/${orderId}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error("Error deleting order from backend:", error);
        }
    };

    // --- Link Click Tracking State ---
    const [linkClicks, setLinkClicks] = useState(() => {
        try {
            const localData = localStorage.getItem('parikh-link-clicks');
            if (localData) {
                const parsed = JSON.parse(localData);
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                    const merged = { ...DEFAULT_LINK_CLICKS };
                    for (const key in DEFAULT_LINK_CLICKS) {
                        if (typeof parsed[key] === 'number') {
                            merged[key] = parsed[key];
                        }
                    }
                    return merged;
                }
            }
            return DEFAULT_LINK_CLICKS;
        } catch {
            return DEFAULT_LINK_CLICKS;
        }
    });

    useEffect(() => {
        safeSetItem('parikh-link-clicks', JSON.stringify(linkClicks));
    }, [linkClicks]);

    const trackClick = (linkKey) => {
        if (linkKey !== 'Main URL Visits (Homepage Loads)') return;
        setLinkClicks(prev => {
            const safePrev = (prev && typeof prev === 'object' && !Array.isArray(prev)) ? prev : DEFAULT_LINK_CLICKS;
            return {
                ...safePrev,
                [linkKey]: (Number(safePrev[linkKey]) || 0) + 1
            };
        });
    };

    const resetClicks = () => {
        setLinkClicks(DEFAULT_LINK_CLICKS);
    };

    return (
        <StoreContext.Provider value={{
            products,
            loadingProducts,
            addProduct,
            updateProduct,
            deleteProduct,
            orders,
            loadingOrders,
            placeOrder,
            updateOrderStatus,
            cancelOrder,
            deleteOrder,
            linkClicks,
            trackClick,
            resetClicks
        }}>
            {children}
        </StoreContext.Provider>
    );
};
