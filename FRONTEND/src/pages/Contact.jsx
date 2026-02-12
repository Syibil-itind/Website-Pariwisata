import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Hubungi Kami</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                    Punya pertanyaan tentang perjalanan Anda? Butuh bantuan? Tim kami siap membantu Anda merencanakan liburan yang sempurna.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Information Cards */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
                        <div className="bg-blue-50 p-3 rounded-lg mr-4">
                            <MapPin className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Alamat Kantor</h3>
                            <p className="text-gray-600 text-sm">
                                Jl. Arah Sorake Km. 5<br />
                                Teluk Dalam, Nias Selatan<br />
                                Sumatera Utara 22865
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
                        <div className="bg-green-50 p-3 rounded-lg mr-4">
                            <Mail className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Email Kami</h3>
                            <p className="text-gray-600 text-sm mb-2">dispar@niasselatankab.go.id</p>
                            <p className="text-gray-600 text-sm">info@niasselatankab.go.id</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
                        <div className="bg-orange-50 p-3 rounded-lg mr-4">
                            <Phone className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">Hubungi Kami</h3>
                            <p className="text-gray-600 text-sm mb-2">(0639) 21234</p>
                            <p className="text-gray-500 text-xs text-italics">Sen - Jum, 08:00 - 16:00 WIB</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form & Actions */}
                <div className="lg:col-span-2 space-y-8">
                    {/* WhatsApp Action */}
                    <div className="bg-green-600 rounded-xl p-8 text-white text-center shadow-lg">
                        <h2 className="text-2xl font-bold mb-4">Butuh Jawaban Cepat?</h2>
                        <p className="mb-6 opacity-90">Chat langsung dengan tim layanan pelanggan kami via WhatsApp.</p>
                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-3 bg-white text-green-700 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-sm"
                        >
                            <MessageCircle className="w-5 h-5 mr-2" />
                            Chat di WhatsApp
                        </a>
                    </div>

                    {/* Placeholder Form */}
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="Nama Anda" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary" placeholder="email@anda.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                                <textarea className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary h-32" placeholder="Bagaimana kami bisa membantu?"></textarea>
                            </div>
                            <button type="button" className="w-full px-6 py-3 bg-gray-800 text-white font-medium rounded-md hover:bg-gray-900 transition-colors">
                                Kirim Pesan
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
