import React from 'react';
import { hotelPromos } from '../data/data';
import { Calendar, Tag, Star, ArrowRight, Hotel } from 'lucide-react';
import { Link } from 'react-router-dom';

const PromoHotel = () => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000"
                    alt="Hotel Promo Hero"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
                    <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-4 animate-fade-in-up">
                        PROMO SPESIAL
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg animate-fade-in-up delay-100">
                        Penginapan Terbaik, Harga Hemat
                    </h1>
                    <p className="text-lg text-emerald-50 max-w-2xl animate-fade-in-up delay-200">
                        Temukan penawaran eksklusif untuk liburan impian Anda di Nias Selatan.
                    </p>
                </div>
            </div>

            {/* Promo List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-30">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {hotelPromos.map((promo) => (
                        <div key={promo.id} className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={promo.image}
                                    alt={promo.hotelName}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    LIMITED OFFER
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
                                    <div className="flex items-center text-emerald-300 text-xs font-medium mb-1">
                                        <Hotel className="w-3 h-3 mr-1" />
                                        {promo.hotelName}
                                    </div>
                                    <h3 className="text-lg font-bold text-white leading-tight">{promo.promoTitle}</h3>
                                </div>
                            </div>
                            <div className="p-4 flex flex-col grow">
                                <div className="flex items-center gap-1 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-3 h-3 ${i < Math.floor(promo.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                    <span className="text-gray-500 text-xs ml-1">({promo.rating})</span>
                                </div>
                                <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-3">
                                    {promo.description}
                                </p>
                                <div className="mt-auto">
                                    <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg mb-4 border border-emerald-100">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-gray-500 line-through">{promo.originalPrice}</span>
                                            <span className="text-lg font-bold text-emerald-600">{promo.price}</span>
                                        </div>
                                    </div>
                                    <button className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg transition-colors flex items-center justify-center group-hover:bg-emerald-500">
                                        Pesan <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ / Info Section */}
                <div className="mt-20 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Butuh Bantuan?</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Tim kami siap membantu Anda menemukan akomodasi terbaik sesuai kebutuhan dan anggaran Anda.
                    </p>
                    <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-emerald-700 bg-emerald-100 hover:bg-emerald-200 transition-colors">
                        Hubungi Kami
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PromoHotel;
