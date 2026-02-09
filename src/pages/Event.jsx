import React, { useState } from 'react';
import { events, agendas } from '../data/data';
import { Calendar, MapPin, Clock, ArrowRight, Filter } from 'lucide-react';

const Event = () => {
    const [activeTab, setActiveTab] = useState('event'); // 'event' or 'agenda'

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section */}
            <div className="relative h-[400px] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: "url('/src/assets/hero-bg.png')" }}
                ></div>
                <div className="absolute inset-0 bg-emerald-900/80"></div>

                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] bg-[length:40px_40px]"></div>

                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 border border-white/20 text-xs font-bold tracking-widest mb-4 uppercase">
                        Jadwal & Kegiatan
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
                        Agenda & Acara
                    </h1>
                    <p className="text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed font-light">
                        Jangan lewatkan berbagai festival budaya, perayaan lokal, dan kegiatan resmi pemerintah <br className="hidden md:block" /> di Kabupaten Nias Selatan.
                    </p>
                </div>

                {/* Bottom Curve */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-50 rounded-t-[50%] scale-x-150 z-20 translate-y-8"></div>
            </div>

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 -mt-16">

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white/80 backdrop-blur-xl p-1.5 rounded-full shadow-xl border border-white/50 flex space-x-2">
                        <button
                            onClick={() => setActiveTab('event')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center ${activeTab === 'event'
                                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                                : 'text-gray-500 hover:text-emerald-600 hover:bg-emerald-50'
                                }`}
                        >
                            <Calendar className="w-4 h-4 mr-2" />
                            Event Pariwisata
                        </button>
                        <button
                            onClick={() => setActiveTab('agenda')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center ${activeTab === 'agenda'
                                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                                : 'text-gray-500 hover:text-emerald-600 hover:bg-emerald-50'
                                }`}
                        >
                            <Clock className="w-4 h-4 mr-2" />
                            Agenda Dinas
                        </button>
                    </div>
                </div>

                {activeTab === 'event' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {events.map((event) => (
                            <div key={event.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full">
                                <div className="relative h-56 overflow-hidden">
                                    <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 relative z-10"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 z-20"></div>

                                    <div className="absolute top-3 right-3 z-30">
                                        <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-emerald-800 shadow-sm uppercase tracking-wide">
                                            {event.category}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-3 left-4 z-30">
                                        <div className="flex items-center text-white/90 text-xs font-medium backdrop-blur-sm bg-black/20 rounded-full px-2 py-0.5 w-fit">
                                            <Calendar className="w-3 h-3 mr-1.5 shrink-0" />
                                            <span className="truncate">{event.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col grow">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight line-clamp-2 group-hover:text-emerald-600 transition-colors">
                                        {event.title}
                                    </h3>

                                    <div className="flex items-start mb-3 text-xs text-gray-500">
                                        <MapPin className="w-3.5 h-3.5 mr-1.5 text-emerald-600 shrink-0 mt-0.5" />
                                        <span className="line-clamp-1">{event.location}</span>
                                    </div>

                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 grow">
                                        {event.description}
                                    </p>

                                    <button className="w-full py-2.5 bg-gray-50 text-gray-700 text-xs font-bold rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 flex items-center justify-center mt-auto">
                                        Lihat Detail
                                        <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto">
                        <div className="relative border-l-2 border-emerald-100 pl-8 ml-4 space-y-8">
                            {agendas.map((agenda) => (
                                <div key={agenda.id} className="relative group">
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full border-4 border-white bg-emerald-200 group-hover:bg-emerald-500 transition-colors shadow-sm"></div>

                                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-emerald-100 transition-all duration-300">
                                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                            <div className="shrink-0 w-20 h-20 bg-linear-to-br from-emerald-50 to-emerald-100 rounded-2xl flex flex-col items-center justify-center text-emerald-700 border border-emerald-100/50 shadow-inner">
                                                <span className="text-2xl font-black tracking-tight">{agenda.date.split(' ')[0]}</span>
                                                <span className="text-xs font-bold uppercase tracking-wider">{agenda.date.split(' ')[1].substring(0, 3)}</span>
                                            </div>
                                            <div className="grow">
                                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wide ${agenda.type === 'Rapat' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                                                        }`}>
                                                        {agenda.type}
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">{agenda.title}</h3>
                                                <div className="flex flex-wrap text-sm text-gray-500 gap-y-2 gap-x-6">
                                                    <div className="flex items-center">
                                                        <Clock className="w-4 h-4 mr-2 text-emerald-400" />
                                                        {agenda.time}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <MapPin className="w-4 h-4 mr-2 text-emerald-400" />
                                                        {agenda.location}
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="hidden md:flex p-2 rounded-full text-gray-300 hover:text-emerald-600 hover:bg-emerald-50 transition-all self-center">
                                                <ArrowRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Event;
