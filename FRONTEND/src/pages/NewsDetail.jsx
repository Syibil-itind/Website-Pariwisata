import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { news } from '../data/data';

const NewsDetail = () => {
    const { id } = useParams();
    const newsItem = news.find(item => item.id === parseInt(id));

    if (!newsItem) {
        return (
            <div className="min-h-screen pt-20 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Berita Tidak Ditemukan</h2>
                <Link to="/" className="text-primary hover:underline">Kembali ke Beranda</Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-16 min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center text-gray-600 hover:text-primary mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Kembali ke Beranda
                </Link>

                <article className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="h-64 sm:h-96 w-full relative">
                        <img
                            src={newsItem.image}
                            alt={newsItem.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                            <div className="flex items-center text-white/90 text-sm mb-3 space-x-4">
                                <span className="flex items-center bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {new Date(newsItem.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                                </span>
                                <span className="flex items-center bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                                    <User className="w-4 h-4 mr-2" />
                                    Admin Disbudparpora
                                </span>
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight text-shadow-lg">
                                {newsItem.title}
                            </h1>
                        </div>
                    </div>

                    <div className="p-6 sm:p-10">
                        <div className="prose prose-lg max-w-none text-gray-700">
                            {/* Render content paragraphs. If content is missing, fallback to summary. */}
                            {(newsItem.content || newsItem.summary).split('\n\n').map((paragraph, index) => (
                                <p key={index} className="mb-4 leading-relaxed whitespace-pre-line">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default NewsDetail;
