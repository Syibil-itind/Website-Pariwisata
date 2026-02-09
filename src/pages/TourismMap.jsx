import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { tourismSpots, culinarySpots } from '../data/data';
import { Map as MapIcon, Navigation, Filter, X, ChevronRight } from 'lucide-react';

// Fix for default Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to fly to selected spot
const FlyToSpot = ({ spot }) => {
    const map = useMap();
    useEffect(() => {
        if (spot) {
            map.flyTo([spot.lat, spot.lng], 14, { duration: 1.5 });
        }
    }, [spot, map]);
    return null;
};

const TourismMap = () => {
    // Center of map (average of spots or fixed point)
    const center = [-6.85, 107.6191];

    // Merge spots with type distinction
    const allSpots = [
        ...tourismSpots.map(s => ({ ...s, category: 'Wisata' })),
        ...culinarySpots.map(s => ({ ...s, category: 'Kuliner' }))
    ];

    const [filter, setFilter] = useState('Semua');
    const [filteredSpots, setFilteredSpots] = useState(allSpots);
    const [selectedSpot, setSelectedSpot] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    useEffect(() => {
        if (filter === 'Semua') {
            setFilteredSpots(allSpots);
        } else {
            setFilteredSpots(allSpots.filter(spot => spot.category === filter));
        }
    }, [filter]);

    const handleSpotClick = (spot) => {
        setSelectedSpot(spot);
        setIsSidebarOpen(true);
    };

    return (
        <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden relative">

            {/* Sidebar */}
            <div
                className={`bg-white shadow-xl z-400 transition-all duration-300 flex flex-col absolute md:static inset-y-0 left-0 ${isSidebarOpen ? 'w-full md:w-96 translate-x-0' : 'w-0 -translate-x-full md:w-0 md:translate-x-0'
                    } overflow-hidden`}
            >
                {/* Sidebar Header & Filters */}
                <div className="p-4 border-b bg-white z-10">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center">
                            <MapIcon className="w-5 h-5 text-primary mr-2" />
                            <h2 className="font-bold text-gray-800 text-lg">Jelajahi Nisel</h2>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="md:hidden p-1 hover:bg-gray-100 rounded-full"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                        {['Semua', 'Wisata', 'Kuliner'].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${filter === cat
                                    ? 'bg-white text-primary shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sidebar Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedSpot ? (
                        <div className="animate-fade-in">
                            <button
                                onClick={() => setSelectedSpot(null)}
                                className="text-sm text-gray-500 hover:text-primary mb-3 flex items-center"
                            >
                                ← Kembali ke daftar
                            </button>

                            <img
                                src={selectedSpot.image}
                                alt={selectedSpot.name}
                                className="w-full h-48 object-cover rounded-lg shadow-sm mb-4"
                            />

                            <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${selectedSpot.category === 'Wisata'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-orange-100 text-orange-800'
                                    }`}>
                                    {selectedSpot.category}
                                </span>
                                <span className="text-xs text-gray-500">{selectedSpot.type}</span>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedSpot.name}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                {selectedSpot.description}
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                {selectedSpot.category === 'Wisata' && (
                                    <a
                                        href={`/spot/${selectedSpot.id}`}
                                        className="col-span-2 flex items-center justify-center py-2.5 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-colors"
                                    >
                                        Lihat Detail Lengkap
                                    </a>
                                )}
                                <a
                                    href={selectedSpot.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="col-span-2 flex items-center justify-center py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                                >
                                    <Navigation className="w-4 h-4 mr-2" />
                                    Buka Navigasi
                                </a>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                                {filteredSpots.length} Destinasi Ditemukan
                            </p>
                            {filteredSpots.map(spot => (
                                <div
                                    key={`${spot.category}-${spot.id}`}
                                    onClick={() => handleSpotClick(spot)}
                                    className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200 transition-all group"
                                >
                                    <img
                                        src={spot.image}
                                        alt={spot.name}
                                        className="w-20 h-20 rounded-md object-cover shrink-0 bg-gray-200"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-gray-800 group-hover:text-primary truncate">{spot.name}</h4>
                                        <div className="flex items-center gap-2 text-xs mb-1">
                                            <span className={spot.category === 'Wisata' ? 'text-emerald-600' : 'text-orange-600'}>
                                                {spot.type}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 line-clamp-2">{spot.description}</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-gray-300 self-center group-hover:text-primary" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar Toggle Button (Mobile) */}
            {!isSidebarOpen && (
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="absolute bottom-4 left-4 z-400 md:hidden bg-white p-3 rounded-full shadow-lg text-primary"
                >
                    <Filter className="w-6 h-6" />
                </button>
            )}

            {/* Map */}
            <div className="flex-1 w-full h-full relative z-0">
                <MapContainer
                    center={center}
                    zoom={11}
                    scrollWheelZoom={true}
                    className="h-full w-full"
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <FlyToSpot spot={selectedSpot} />

                    {filteredSpots.map((spot) => (
                        <Marker
                            key={`${spot.category}-${spot.id}`}
                            position={[spot.lat, spot.lng]}
                            eventHandlers={{
                                click: () => handleSpotClick(spot),
                            }}
                        >
                            {/* Optional: No Popup if we use Sidebar, or minimal popup */}
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default TourismMap;
