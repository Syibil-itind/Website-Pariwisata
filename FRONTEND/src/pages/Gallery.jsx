import React, { useState } from 'react';
import { galleryItems } from '../data/data';
import { Image, X } from 'lucide-react';

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [selectedImage, setSelectedImage] = useState(null);

    const categories = ['Semua', 'Budaya', 'Tari', 'Makanan', 'Baju Adat', 'Pantai'];

    const filteredItems = activeCategory === 'Semua'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section (Video/Slider) */}
                <div className="relative h-[400px] rounded-3xl overflow-hidden mb-16 shadow-2xl group">
                    <div className="absolute inset-0 bg-black/40 z-10 transition-opacity duration-500 group-hover:bg-black/30"></div>
                    <div className="absolute inset-0 w-full h-full">
                        <iframe
                            className="w-full h-full object-cover pointer-events-none scale-150"
                            src="https://www.youtube.com/embed/zabuaDNgnyM?autoplay=1&mute=1&controls=0&loop=1&playlist=zabuaDNgnyM&showinfo=0&rel=0&iv_load_policy=3&disablekb=1"
                            title="Nias Selatan Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
                        <div className="animate-fade-in-up">
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
                                Galeri Nias Selatan
                            </h1>
                            <p className="text-lg md:text-xl text-emerald-50 max-w-2xl mx-auto font-medium drop-shadow-md">
                                Menjelajahi keindahan alam, kekayaan budaya, dan momen tak terlupakan di Bumi Nias Selatan.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Cultural Resume Section (Zig-Zag Layout) */}
                <div className="mb-20 space-y-16">
                    {/* Item 1: Text Left, Image Right */}
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        <div className="md:w-1/2 order-2 md:order-1">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-primary pl-4">
                                Pesona Pulau Nias (Tanö Niha)
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-justify">
                                Pulau Nias adalah permata di Samudra Hindia yang menyimpan kekayaan peradaban megalitikum tertua yang masih hidup di dunia. Dikenal dengan keramahan penduduknya (“Ya’ahowu”) dan ombak kelas dunianya, Nias adalah perpaduan harmonis antara kekuatan tradisi leluhur dan keindahan alam tropis yang memukau.
                            </p>
                        </div>
                        <div className="md:w-1/2 order-1 md:order-2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg group">
                            <img
                                src="https://images.unsplash.com/photo-1596402115935-46fd683cb3b6?auto=format&fit=crop&q=80&w=800"
                                alt="Pesona Nias"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    </div>

                    {/* Item 2: Image Left, Text Right */}
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        <div className="md:w-1/2 order-1 h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg group">
                            <img
                                src="https://images.unsplash.com/photo-1589308153303-3fa829469e34?auto=format&fit=crop&q=80&w=800"
                                alt="Keunikan Nias Selatan"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                        <div className="md:w-1/2 order-2">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-r-4 border-primary pr-4 text-right md:text-right">
                                Keunikan Nias Selatan
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-justify">
                                Sebagai jantung budaya Nias, wilayah Selatan menjadi pusat pelestarian adat yang paling kental. Di sini, desa-desa adat dengan deretan Omo Hada (rumah tradisional) yang megah masih berdiri kokoh, menjadi saksi bisu sejarah panjang masyarakat petarung yang kini bertransformasi menjadi masyarakat yang menjunjung tinggi nilai persaudaraan dan gotong royong.
                            </p>
                        </div>
                    </div>

                    {/* Item 3: Text Left, Image Right */}
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        <div className="md:w-1/2 order-2 md:order-1">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-l-4 border-primary pl-4">
                                Harmoni Budaya & Alam
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-justify">
                                Dari tradisi Lompat Batu (Hombo Batu) yang mendunia hingga tari perang yang energik, setiap sudut Nias Selatan bercerita. Kehidupan masyarakatnya yang selaras dengan alam tercermin dari kearifan lokal dalam menjaga lingkungan, mulai dari pesisir pantai Sorake yang legendaris hingga pedalaman desa yang asri.
                            </p>
                        </div>
                        <div className="md:w-1/2 order-1 md:order-2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg group">
                            <img
                                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800"
                                alt="Harmoni Alam"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeCategory === cat
                                ? 'bg-primary text-white shadow-lg scale-105'
                                : 'bg-white text-gray-600 hover:bg-gray-200 hover:text-gray-900 border border-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="break-inside-avoid relative group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                            onClick={() => setSelectedImage(item)}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                                    {item.category}
                                </span>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-xs text-gray-200 line-clamp-2">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">Belum ada foto untuk kategori ini.</p>
                    </div>
                )}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-fade-in">
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-white/10 rounded-full transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <div className="max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-2xl">
                        <div className="md:w-2/3 bg-black flex items-center justify-center relative h-[50vh] md:h-auto">
                            {selectedImage.type === 'video' && selectedImage.videoUrl ? (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`${selectedImage.videoUrl}${selectedImage.videoUrl.includes('?') ? '&' : '?'}autoplay=1&mute=1`}
                                    title={selectedImage.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full object-cover"
                                    style={{ pointerEvents: 'auto' }}
                                ></iframe>
                            ) : (
                                <img
                                    src={selectedImage.image}
                                    alt={selectedImage.title}
                                    className="max-w-full max-h-full object-contain"
                                />
                            )}
                        </div>
                        <div className="md:w-1/3 p-8 flex flex-col justify-center bg-white">
                            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full w-max mb-4">
                                {selectedImage.category}
                            </span>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedImage.title}</h2>
                            <p className="text-gray-600 leading-relaxed">
                                {selectedImage.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
