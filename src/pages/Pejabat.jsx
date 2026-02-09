import React from 'react';
import { officials } from '../data/data';
import { Linkedin, Mail, Quote } from 'lucide-react';

const Pejabat = () => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section */}
            <div className="relative h-[400px] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: "url('/src/assets/hero-bg.png')" }}
                ></div>
                <div className="absolute inset-0 bg-emerald-900/80"></div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/30 to-transparent"></div>

                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 border border-white/20 text-xs font-bold tracking-widest mb-6 uppercase">
                        Struktur Organisasi
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
                        Profil Pejabat
                    </h1>
                    <p className="text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed font-light">
                        Mengenal lebih dekat para pemimpin yang berdedikasi memajukan <br className="hidden md:block" /> pariwisata dan kebudayaan Nias Selatan.
                    </p>
                </div>

                {/* Bottom Curve */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-50 rounded-t-[50%] scale-x-150 z-20 translate-y-8"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {officials.map((official) => (
                        <div key={official.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
                            {/* Image Container */}
                            <div className="relative h-80 overflow-hidden bg-gray-100">
                                <div className="absolute inset-0 bg-linear-to-t from-emerald-900/40 to-transparent z-10"></div>
                                <img
                                    src={official.image}
                                    alt={official.name}
                                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0"
                                />

                                {/* Overlay Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        <button className="p-2.5 bg-white/20 hover:bg-emerald-500 rounded-full text-white backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-lg">
                                            <Linkedin className="w-5 h-5" />
                                        </button>
                                        <button className="p-2.5 bg-white/20 hover:bg-emerald-500 rounded-full text-white backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-lg">
                                            <Mail className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-6 text-center flex flex-col grow relative">
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-1 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <h3 className="text-xl font-bold text-gray-900 mb-1 leading-tight group-hover:text-emerald-700 transition-colors">
                                    {official.name}
                                </h3>
                                <p className="text-emerald-600 font-medium text-sm mb-4 uppercase tracking-wide">
                                    {official.role}
                                </p>

                                <div className="mt-auto pt-4 border-t border-gray-100">
                                    <Quote className="w-6 h-6 text-emerald-100 mx-auto mb-2 transform rotate-180" />
                                    <p className="text-gray-500 text-sm leading-relaxed italic">
                                        "{official.description}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pejabat;
