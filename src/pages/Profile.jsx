import React from 'react';
import { organizationTeam } from '../data/data';
import { Users, Target, Shield } from 'lucide-react';

const Profile = () => {
    return (
        <div className="bg-white">
            {/* Mission/Vision Section */}
            <div className="bg-primary/5 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Profil Dinas</h1>
                        <p className="mt-4 text-lg text-gray-600">Dinas Pariwisata Kabupaten Nias Selatan berdedikasi untuk memajukan potensi wisata daerah.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-6">
                                <Target className="w-8 h-8 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi Kami</h2>
                            <p className="text-gray-600">
                                Menjadi contoh terdepan ekowisata di wilayah ini, menumbuhkan apresiasi terhadap alam sambil mendukung pertumbuhan komunitas lokal.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                            <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-6">
                                <Shield className="w-8 h-8 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Misi Kami</h2>
                            <p className="text-gray-600">
                                Mengembangkan fasilitas kelas dunia, menjaga integritas lingkungan, dan mengurasi pengalaman budaya yang unik bagi setiap pengunjung.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Struktur Organisasi</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {organizationTeam.map((member, index) => (
                        <div key={index} className="text-center group">
                            <div className="relative inline-block mb-4">
                                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-primary transition-colors duration-300">
                                    <img
                                        src={member.photoUrl}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                            <p className="text-primary font-medium">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Profile;
