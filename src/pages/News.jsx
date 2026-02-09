import React from 'react';
import { news } from '../data/data';
import { Calendar, ArrowRight } from 'lucide-react';

const News = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Berita & Acara</h1>
                <p className="mt-4 text-lg text-gray-600">Pembaruan terkini dari sekitar Nias Selatan</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.map((item) => (
                    <article key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-100">
                        <div className="h-48 overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <div className="p-6">
                            <div className="flex items-center text-sm text-gray-500 mb-3">
                                <Calendar className="w-4 h-4 mr-2 text-primary" />
                                {new Date(item.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h2>
                            <p className="text-gray-600 mb-4 line-clamp-3">
                                {item.summary}
                            </p>
                            <button className="text-primary font-medium inline-flex items-center hover:text-green-700">
                                Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-1" />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default News;
