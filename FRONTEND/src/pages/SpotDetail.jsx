import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Navigation, ArrowLeft, Hotel, DollarSign, Phone } from 'lucide-react';
import { tourismSpots } from '../data/data';
import { accommodations } from '../data/data';
import { calculateDistance } from '../utils/geo';

const SpotDetail = () => {
    const { id } = useParams();
    const [spot, setSpot] = useState(null);
    const [nearbyAccommodations, setNearbyAccommodations] = useState([]);

    useEffect(() => {
        const foundSpot = tourismSpots.find(s => s.id === parseInt(id));
        setSpot(foundSpot);

        if (foundSpot) {
            // Filter accommodations within 5km radius
            const nearby = accommodations.filter(acc => {
                const distance = calculateDistance(
                    foundSpot.lat,
                    foundSpot.lng,
                    acc.lat,
                    acc.lng
                );
                // Attach distance to object for display
                acc.distance = distance.toFixed(2);
                return distance <= 5.0; // 5km threshold
            }).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

            setNearbyAccommodations(nearby);
        }
    }, [id]);

    if (!spot) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-xl text-gray-500">Tempat tidak ditemukan.</div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in pb-12">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full">
                <img
                    src={spot.image}
                    alt={spot.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 sm:p-12">
                    <div className="max-w-7xl mx-auto w-full">
                        <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
                            <ArrowLeft className="w-5 h-5 mr-2" /> Kembali ke Beranda
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{spot.name}</h1>
                        <span className="inline-block px-3 py-1 bg-primary text-white text-sm font-medium rounded-full mb-4">
                            {spot.type}
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Tentang</h2>
                            <p className="text-gray-600 leading-relaxed text-lg mb-6">
                                {spot.description}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href={spot.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                                >
                                    <Navigation className="w-5 h-5 mr-2" />
                                    Petunjuk Arah
                                </a>
                                <a
                                    href={`https://www.google.com/maps/search/hotels+near+${spot.lat},${spot.lng}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                                >
                                    <Hotel className="w-5 h-5 mr-2" />
                                    Hotel Lainnya
                                </a>
                            </div>
                        </div>

                        {/* Nearby Accommodations */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                <Hotel className="w-6 h-6 mr-2 text-primary" />
                                Rekomendasi Penginapan
                                <span className="ml-3 text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                    Dalam 5km
                                </span>
                            </h2>

                            {nearbyAccommodations.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {nearbyAccommodations.map((acc) => (
                                        <div key={acc.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-100">
                                            <div className="h-48 overflow-hidden">
                                                <img
                                                    src={acc.image}
                                                    alt={acc.name}
                                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            <div className="p-4">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="font-bold text-lg text-gray-800">{acc.name}</h3>
                                                    <span className="text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded">
                                                        {acc.priceRange}
                                                    </span>
                                                </div>
                                                <div className="flex items-center text-gray-500 text-sm mb-2">
                                                    <MapPin className="w-4 h-4 mr-1 text-primary" />
                                                    {acc.distance} km away
                                                </div>
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <Phone className="w-4 h-4 mr-1 text-primary" />
                                                    {acc.contact}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-500">
                                    Tidak ada rekomendasi spesifik dalam jarak 5km. Coba tombol "Hotel Lainnya" di atas.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar / Info */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 sticky top-24">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Info Lokasi</h3>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                    <div>
                                        <span className="block text-sm font-medium text-gray-500">Koordinat</span>
                                        <span className="text-gray-900 font-mono text-sm">{spot.lat}, {spot.lng}</span>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <Navigation className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                    <div>
                                        <span className="block text-sm font-medium text-gray-500">Wilayah</span>
                                        <span className="text-gray-900">Nias Selatan, Sumatera Utara</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpotDetail;
