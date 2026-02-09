import React from 'react';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <img
                                src={logo}
                                alt="Logo"
                                className="w-12 h-12 object-contain bg-white rounded-full p-0.5"
                            />
                            <div>
                                <h3 className="text-lg font-bold leading-none">DISBUDPARPORA</h3>
                                <p className="text-xs text-emerald-400 font-medium tracking-wide">KABUPATEN NIAS SELATAN</p>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                            Informasi Pariwisata Nias Selatan yang dikelola oleh Dinas Kebudayaan, Pariwisata dan Olahraga Nias Selatan.
                        </p>
                        <div className="flex space-x-3 pt-2">
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white transition-all">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white transition-all">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-400 hover:text-white transition-all">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Links & Contact Section */}
                    <div className="grid grid-cols-2 gap-6">
                        {/* Quick Links */}
                        <div>
                            <h4 className="text-md font-bold mb-3 text-white border-b border-emerald-500 pb-1 inline-block">Pranala Luar</h4>
                            <ul className="space-y-2 text-xs text-slate-400">
                                <li><Link to="/" className="hover:text-emerald-400 transition-colors">Beranda</Link></li>
                                <li><Link to="/event" className="hover:text-emerald-400 transition-colors">Event & Agenda</Link></li>
                                <li><Link to="/pejabat" className="hover:text-emerald-400 transition-colors">Pejabat</Link></li>
                                <li><Link to="/map" className="hover:text-emerald-400 transition-colors">Peta Wisata</Link></li>
                                <li><Link to="/promo" className="hover:text-emerald-400 transition-colors">Promo Hotel</Link></li>
                                <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Galeri</Link></li>
                                <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Kontak</Link></li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-md font-bold mb-3 text-white border-b border-emerald-500 pb-1 inline-block">Hubungi Kami</h4>
                            <ul className="space-y-3 text-xs text-slate-400">
                                <li className="flex items-start">
                                    <MapPin className="w-4 h-4 mr-2 text-emerald-500 shrink-0 mt-0.5" />
                                    <span>Jl. Arah Lagundri No. 1, Teluk Dalam, Nias Selatan</span>
                                </li>
                                <li className="flex items-center">
                                    <Phone className="w-4 h-4 mr-2 text-emerald-500 shrink-0" />
                                    <span>(0630) 123456</span>
                                </li>
                                <li className="flex items-center">
                                    <Mail className="w-4 h-4 mr-2 text-emerald-500 shrink-0" />
                                    <span>dispar@niasselatankab.go.id</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-6 mt-8 text-center">
                    <p className="text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} Dinas Pariwisata Kabupaten Nias Selatan. Hak Cipta Dilindungi.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
