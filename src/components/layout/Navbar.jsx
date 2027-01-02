import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Search, Package, MessageCircle, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { BrandLogoMark } from '../ui/Doodles';

const WHATSAPP_URL = 'https://wa.me/916357533557';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { cartCount, setIsCartOpen } = useCart();
    const { user, logout } = useAuth();
    const { trackClick } = useStore();
    const location = useLocation();
    const navigate = useNavigate();
    const menuRef = useRef(null);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/products' },
        { name: 'Categories', path: '/#categories' },
        { name: 'Customisation', path: '/customise' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/#contact' },
    ];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        if (path.startsWith('/#')) return false;
        return location.pathname.startsWith(path);
    };

    useEffect(() => {
        if (!location.hash) return;
        const targetId = location.hash.replace('#', '');
        const timer = setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return () => clearTimeout(timer);
    }, [location.pathname, location.hash]);

    const handleNavClick = (path, name) => {
        setIsOpen(false);
        trackClick(`Navbar: ${name}`);
        if (path.startsWith('/#')) {
            const targetId = path.replace('/#', '');
            if (targetId === 'contact') {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                return;
            }
            if (location.pathname !== '/') {
                navigate(`/#${targetId}`);
            } else {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const q = searchQuery.trim();
        setIsOpen(false);
        navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    };

    return (
        <header
            className="sticky top-0 z-50 bg-[#FAF8F2]/92 backdrop-blur-xl border-b border-[#171717]/10"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20 gap-3">
                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={() => trackClick('Navbar: Logo')}
                        className="flex items-center gap-2.5 shrink-0 group"
                    >
                        <BrandLogoMark size="w-9 h-9 md:w-10 md:h-10" />
                        <div className="leading-none">
                            <span className="block font-display text-base md:text-lg font-bold tracking-tight text-[#171717] group-hover:text-[#743BFF] transition-colors">
                                PARIKH
                            </span>
                            <span className="block font-display text-xs md:text-sm font-bold tracking-[0.14em] text-[#171717]">
                                AGENCY
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
                        {navLinks.map((link) =>
                            link.path.startsWith('/#') ? (
                                <button
                                    key={link.name}
                                    type="button"
                                    onClick={() => handleNavClick(link.path, link.name)}
                                    className="px-3.5 py-2 rounded-full text-sm font-semibold text-[#171717]/80 hover:text-[#743BFF] hover:bg-[#171717]/5 transition-all cursor-pointer whitespace-nowrap"
                                >
                                    {link.name}
                                </button>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => trackClick(`Navbar: ${link.name}`)}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                                        isActive(link.path)
                                            ? 'bg-[#743BFF] text-white shadow-md shadow-[#743BFF]/25'
                                            : 'text-[#171717]/80 hover:text-[#743BFF] hover:bg-[#171717]/5'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            )
                        )}
                    </nav>

                    {/* Desktop Right Controls */}
                    <div className="hidden md:flex items-center gap-2.5 shrink-0">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="w-4 h-4 text-[#171717]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products.."
                                className="w-44 xl:w-52 pl-9 pr-3.5 py-2 rounded-full bg-[#EFECE4] border border-[#171717]/10 text-sm text-[#171717] placeholder-[#171717]/45 focus:outline-none focus:border-[#743BFF] focus:bg-white transition-all"
                            />
                        </form>

                        <button
                            type="button"
                            onClick={() => {
                                setIsCartOpen(true);
                                trackClick('Navbar: Cart');
                            }}
                            aria-label="Open shopping cart"
                            className="relative p-2.5 rounded-full bg-white border border-[#171717]/10 text-[#171717] hover:border-[#743BFF] hover:text-[#743BFF] transition-all cursor-pointer"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#171717] text-[#D7FF45] text-[10px] font-bold flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {user ? (
                            <div className="relative" ref={menuRef}>
                                <button
                                    type="button"
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    aria-label="Account menu"
                                    className="flex items-center gap-1.5 p-1 pr-2.5 rounded-full bg-white border border-[#171717]/10 hover:border-[#743BFF] transition-all cursor-pointer"
                                >
                                    <div className="w-7 h-7 rounded-full bg-[#743BFF] text-white flex items-center justify-center text-xs font-bold">
                                        {user.name?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <span className="text-xs font-bold text-[#171717] max-w-[72px] truncate hidden xl:block">
                                        {user.name}
                                    </span>
                                </button>
                                {isUserMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-[#171717]/10 studio-shadow py-2 z-50">
                                        <div className="px-4 py-2.5 border-b border-[#171717]/8">
                                            <p className="text-sm font-bold text-[#171717] truncate">{user.name}</p>
                                            <p className="text-xs text-[#171717]/55 truncate">{user.email}</p>
                                        </div>
                                        {user.role === 'admin' && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setIsUserMenuOpen(false)}
                                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#743BFF] hover:bg-[#FAF8F2] transition-colors"
                                            >
                                                <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                                            </Link>
                                        )}
                                        <Link
                                            to="/my-orders"
                                            onClick={() => setIsUserMenuOpen(false)}
                                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#FAF8F2] transition-colors"
                                        >
                                            <Package className="w-4 h-4 text-[#171717]/60" /> My Orders
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsUserMenuOpen(false);
                                                logout();
                                            }}
                                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                        >
                                            <LogOut className="w-4 h-4" /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                aria-label="Login or register"
                                className="p-2.5 rounded-full bg-white border border-[#171717]/10 text-[#171717] hover:border-[#743BFF] hover:text-[#743BFF] transition-all"
                            >
                                <User className="w-4 h-4" />
                            </Link>
                        )}

                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackClick('Navbar: WhatsApp')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D7FF45] hover:bg-[#C2EB2B] text-[#171717] text-sm font-bold border border-[#171717]/15 shadow-sm transition-all whitespace-nowrap"
                        >
                            <MessageCircle className="w-4 h-4 fill-current" />
                            <span>WhatsApp</span>
                        </a>
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex md:hidden items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setIsCartOpen(true);
                                trackClick('Navbar: Cart');
                            }}
                            aria-label="Open cart"
                            className="relative p-2.5 rounded-full bg-white border border-[#171717]/10 text-[#171717]"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#743BFF] text-white text-[10px] font-bold flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            className="p-2.5 rounded-full bg-[#171717] text-white"
                        >
                            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="lg:hidden bg-[#FAF8F2] border-t border-[#171717]/10 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain shadow-xl">
                    <div className="px-4 py-5 space-y-4">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="w-4 h-4 text-[#171717]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products.."
                                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#171717]/15 text-base text-[#171717] placeholder-[#171717]/45 focus:outline-none focus:border-[#743BFF]"
                            />
                        </form>

                        <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
                            {navLinks.map((link) =>
                                link.path.startsWith('/#') ? (
                                    <button
                                        key={link.name}
                                        type="button"
                                        onClick={() => handleNavClick(link.path, link.name)}
                                        className="px-4 py-3 rounded-2xl bg-white border border-[#171717]/10 text-left text-sm font-bold text-[#171717] hover:border-[#743BFF]"
                                    >
                                        {link.name}
                                    </button>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`px-4 py-3 rounded-2xl text-sm font-bold border ${
                                            isActive(link.path)
                                                ? 'bg-[#743BFF] text-white border-[#743BFF]'
                                                : 'bg-white text-[#171717] border-[#171717]/10'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            )}
                        </nav>

                        <div className="pt-3 border-t border-[#171717]/10 flex flex-col gap-2.5">
                            {user ? (
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between px-3 py-2 bg-white rounded-2xl border border-[#171717]/10">
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-[#171717] truncate">{user.name}</p>
                                            <p className="text-xs text-[#171717]/55 truncate">{user.email}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsOpen(false);
                                                logout();
                                            }}
                                            className="text-xs font-bold text-red-600 px-3 py-1.5 rounded-full bg-red-50"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Link
                                            to="/my-orders"
                                            onClick={() => setIsOpen(false)}
                                            className="text-center py-2.5 rounded-full bg-white border border-[#171717]/15 text-xs font-bold text-[#171717]"
                                        >
                                            My Orders
                                        </Link>
                                        {user.role === 'admin' && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setIsOpen(false)}
                                                className="text-center py-2.5 rounded-full bg-[#743BFF] text-xs font-bold text-white"
                                            >
                                                Admin Panel
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full py-3 rounded-full bg-[#171717] text-white text-center text-sm font-bold"
                                >
                                    Login / Register
                                </Link>
                            )}

                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="w-full py-3 rounded-full bg-[#D7FF45] text-[#171717] border border-[#171717]/15 text-center text-sm font-bold inline-flex items-center justify-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4 fill-current" />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
