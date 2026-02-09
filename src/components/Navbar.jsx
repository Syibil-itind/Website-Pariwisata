import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, MapPin, Menu, X, Home, Info, Phone, Users, Image, Tag, Calendar, UserCheck, ChevronDown, Briefcase } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [location]);

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    const navItems = [
        { name: 'Beranda', path: '/', icon: Home },
        {
            name: 'Bidang',
            icon: Briefcase,
            type: 'dropdown',
            children: [
                { name: 'Bidang Umum', path: '/bidang/umum' },
                { name: 'Bidang Destinasi', path: '/bidang/destinasi' },
                { name: 'Bidang Pemasaran', path: '/bidang/pemasaran' },
                { name: 'Ekonomi Kreatif', path: '/bidang/ekraf' },
            ]
        },
        { name: 'Event & Agenda', path: '/event', icon: Calendar }, // Changed to simplify top-level
        { name: 'Pejabat', path: '/pejabat', icon: UserCheck },
        { name: 'Peta Wisata', path: '/map', icon: Map },
        { name: 'Promo Hotel', path: '/promo', icon: Tag },
        { name: 'Galeri', path: '/gallery', icon: Image },
        { name: 'Kontak', path: '/contact', icon: Phone },
    ];

    const toggleDropdown = (name) => {
        if (activeDropdown === name) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(name);
        }
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <img
                                src={logo}
                                alt="Logo Nias Selatan"
                                className="w-14 h-14 object-contain"
                            />
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-gray-800 tracking-tight leading-none group-hover:text-primary transition-colors">
                                    DINAS PARIWISATA
                                </span>
                                <span className="text-sm font-bold text-primary tracking-tight leading-none">
                                    KABUPATEN NIAS SELATAN
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <div key={item.name} className="relative group">
                                {item.type === 'dropdown' ? (
                                    <button
                                        className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.path) || activeDropdown === item.name
                                            ? 'text-primary bg-primary/5'
                                            : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                                            }`}
                                        onClick={() => toggleDropdown(item.name)}
                                        onMouseEnter={() => setActiveDropdown(item.name)}
                                        onMouseLeave={() => setActiveDropdown(null)}
                                    >
                                        <item.icon className="w-4 h-4 mr-1.5" />
                                        {item.name}
                                        <ChevronDown className={`w-3 h-3 ml-1 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />

                                        {/* Dropdown Content */}
                                        <div className={`absolute top-full left-0 w-56 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top-left ${activeDropdown === item.name ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                                            <div className="py-2">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        to={child.path}
                                                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </button>
                                ) : (
                                    <Link
                                        to={item.path}
                                        className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.path)
                                            ? 'text-primary bg-primary/5'
                                            : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                                            }`}
                                    >
                                        <item.icon className="w-4 h-4 mr-1.5" />
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="px-4 pt-2 pb-6 space-y-1 bg-white shadow-inner border-t border-gray-100">
                    {navItems.map((item) => (
                        <div key={item.name}>
                            {item.type === 'dropdown' ? (
                                <div>
                                    <button
                                        onClick={() => toggleDropdown(item.name)}
                                        className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                                    >
                                        <div className="flex items-center">
                                            <item.icon className="w-5 h-5 mr-3 text-gray-400 group-hover:text-primary" />
                                            {item.name}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`pl-11 space-y-1 overflow-hidden transition-all duration-300 ${activeDropdown === item.name ? 'max-h-60 mt-1 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                to={child.path}
                                                className="block px-3 py-2 rounded-md text-sm text-gray-600 hover:text-primary hover:bg-primary/5"
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    to={item.path}
                                    className={`flex items-center px-3 py-3 rounded-md text-base font-medium transition-colors ${isActive(item.path)
                                        ? 'text-primary bg-primary/5'
                                        : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                                        }`}
                                >
                                    <item.icon className="w-5 h-5 mr-3 text-gray-400 group-hover:text-primary" />
                                    {item.name}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
