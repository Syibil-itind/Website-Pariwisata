import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { divisions } from '../data/data';
import { CheckCircle, Briefcase } from 'lucide-react';

const Bidang = () => {
    const { type } = useParams();
    const division = divisions[type];

    if (!division) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section */}
            <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden group">
                <div className="absolute inset-0 bg-black/50 z-10 transition-opacity duration-500 group-hover:bg-black/40"></div>
                <img
                    src={division.image}
                    alt={division.title}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pb-12">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-bold tracking-widest mb-4 uppercase">
                        Divisi & Bidang
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">
                        {division.title}
                    </h1>
                    <div className="w-24 h-1 bg-emerald-500 rounded-full"></div>
                </div>

                {/* Decorative bottom curve */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-50 rounded-t-[50%] scale-x-150 z-20 translate-y-8"></div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 -mt-12">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden ring-1 ring-black/5">
                    {/* Content Header */}
                    <div className="p-8 md:p-12 border-b border-gray-100 bg-linear-to-b from-white to-gray-50/50">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-5 bg-emerald-50 rounded-2xl text-emerald-600 shrink-0 shadow-inner">
                                <Briefcase className="w-10 h-10" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                    Tentang Bidang
                                    <span className="ml-3 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">Official</span>
                                </h2>
                                <p className="text-lg text-gray-600 leading-relaxed text-justify">
                                    {division.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Tasks Section */}
                    <div className="p-8 md:p-12 bg-white">
                        <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center">
                            <div className="bg-emerald-100 p-2 rounded-lg mr-3">
                                <CheckCircle className="w-5 h-5 text-emerald-600" />
                            </div>
                            Tugas & Fungsi Utama
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {division.tasks.map((task, index) => (
                                <div
                                    key={index}
                                    className="flex items-start p-5 rounded-xl border border-gray-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all duration-300 bg-white group"
                                >
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold mr-4 mt-0.5 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                        {index + 1}
                                    </span>
                                    <span className="text-gray-700 font-medium leading-relaxed group-hover:text-gray-900">{task}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bidang;
