import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Map, MapPin, Calendar, Search } from 'lucide-react';
import { tourismSpots, culinarySpots, news } from '../data/data';

const Home = () => {
    // Get featured items (just taking first 3 for demo)
    const featuredSpots = tourismSpots.slice(0, 3);
    const featuredCulinary = culinarySpots.slice(0, 3);

    // Hero Carousel State
    const [currentSlide, setCurrentSlide] = React.useState(0);

    const heroSlides = [
        {
            id: 1,
            image: "/src/assets/hero-bg.png",
            title: "PESONA NIAS SELATAN",
            subtitle: "KABUPATEN NIAS SELATAN",
            desc: "Informasi Pariwisata Nias Selatan yang dikelola oleh Dinas Kebudayaan, Pariwisata dan Olahraga Nias Selatan."
        },
        {
            id: 2,
            image: "/src/assets/Pulau-Tello.png",
            title: "KEINDAHAN PULAU TELLO",
            subtitle: "SURGA TROPIS",
            desc: "Gugusan pulau eksotis dengan pasir putih dan air jernih yang memanjakan mata."
        },
        {
            id: 3,
            image: "/src/assets/Teluk-Rusa.png",
            title: "PESONA TELUK RUSA",
            subtitle: "ALAM MEMUKAU",
            desc: "Teluk tenang yang dikelilingi perbukitan hijau, tempat sempurna untuk menikmati ketenangan alam."
        }
    ];

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    // News/Events Search State
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredNews = news.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col">
            {/* Hero Section with Parallax Carousel */}
            <div className="relative h-screen overflow-hidden">
                {heroSlides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        {/* Parallax Background */}
                        <div
                            className="absolute inset-0 bg-fixed bg-center bg-cover"
                            style={{
                                backgroundImage: `url('${slide.image}')`,
                            }}
                        >
                            <div className="absolute inset-0 bg-black/50"></div>
                        </div>
                    </div>
                ))}

                <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
                    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in-up">
                        <h1 className="text-4xl sm:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
                            Portal Resmi <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-300">
                                DISBUDPARPORA
                            </span> <br />
                            <span className="text-2xl sm:text-4xl font-light text-white">
                                {heroSlides[currentSlide].subtitle}
                            </span>
                        </h1>
                        <div className="space-y-4">
                            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-wide">
                                {heroSlides[currentSlide].title}
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-md font-light">
                                "{heroSlides[currentSlide].desc}"
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                            <Link
                                to="/map"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-emerald-600 rounded-full hover:bg-emerald-500 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-emerald-500/50"
                            >
                                <Map className="w-5 h-5 mr-2" />
                                Mulai Petualangan
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Carousel Controls */}

                {/* Carousel Indicators */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide ? 'bg-emerald-500 w-8' : 'bg-white/50 hover:bg-white'
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* News Section (Moved to First Position) */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Berita & Acara</h2>
                        <p className="mt-4 text-gray-600">Pembaruan terkini dari sekitar Nias Selatan</p>

                        {/* Search Bar */}
                        <div className="mt-8 max-w-md mx-auto relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm shadow-sm transition-all duration-300"
                                placeholder="Cari berita atau acara..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {filteredNews.length > 0 ? (
                            filteredNews.map((item) => (
                                <article key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full">
                                    <div className="h-48 overflow-hidden relative">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="flex items-center text-sm text-gray-500 mb-3">
                                            <Calendar className="w-4 h-4 mr-2 text-primary" />
                                            {new Date(item.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer">{item.title}</h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3 text-sm flex-1">
                                            {item.summary}
                                        </p>
                                        <Link to={`/news/${item.id}`} className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center mt-auto self-start">
                                            Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                                <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada berita ditemukan</h3>
                                <p className="mt-1 text-sm text-gray-500">Coba kata kunci pencarian yang lain.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Featured Tourism Spots */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Destinasi Populer</h2>
                            <p className="mt-2 text-gray-600">Tempat wajib dikunjungi yang dikurasi khusus untuk Anda</p>
                        </div>
                        <Link to="/map" className="hidden sm:inline-flex items-center text-primary font-semibold hover:text-green-700">
                            Lihat Semua <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredSpots.map((spot) => (
                            <div key={spot.id} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                                <div className="h-64 overflow-hidden">
                                    <img
                                        src={spot.image}
                                        alt={spot.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full pointer-events-none">
                                    <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-xs font-medium text-white mb-2 w-max">
                                        {spot.type}
                                    </span>
                                    <h3 className="text-xl font-bold text-white mb-2">{spot.name}</h3>
                                    <p className="text-gray-200 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-shadow">
                                        {spot.description}
                                    </p>
                                    <Link
                                        to={`/spot/${spot.id}`}
                                        className="inline-flex items-center text-emerald-300 font-semibold text-sm hover:text-emerald-200 pointer-events-auto"
                                    >
                                        Lihat Detail <ArrowRight className="ml-1 w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Link to="/map" className="inline-flex items-center text-primary font-semibold hover:text-green-700">
                            Lihat Semua <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats / Info Section */}
            <section className="py-20 relative bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('/src/assets/hero-bg.png')" }}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-white group-hover:scale-110 transition-transform duration-300">50+</div>
                            <div className="text-emerald-200 font-medium tracking-wide uppercase text-sm">Tempat Wisata</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-white group-hover:scale-110 transition-transform duration-300">30+</div>
                            <div className="text-emerald-200 font-medium tracking-wide uppercase text-sm">Kuliner Lezat</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-white group-hover:scale-110 transition-transform duration-300">20+</div>
                            <div className="text-emerald-200 font-medium tracking-wide uppercase text-sm">Hotel Nyaman</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-white group-hover:scale-110 transition-transform duration-300">100%</div>
                            <div className="text-emerald-200 font-medium tracking-wide uppercase text-sm">Keindahan Alam</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Culinary Highlights */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Cita Rasa PESONA NISEL</h2>
                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Dari masakan tradisional lokal hingga kafe perbukitan modern.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredCulinary.map((spot) => (
                            <div key={spot.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={spot.image}
                                        alt={spot.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full uppercase tracking-wider">
                                            {spot.type}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{spot.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {spot.description}
                                    </p>
                                    <Link to="/map" className="text-primary font-medium hover:text-green-700 text-sm">
                                        Lihat di Peta →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
