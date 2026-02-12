import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
    const location = useLocation();
    const isMapPage = location.pathname === '/map';
    const isHomePage = location.pathname === '/';

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className={`grow ${isMapPage || isHomePage ? 'h-[calc(100vh-64px)] overflow-hidden' : ''}`}>
                {children}
            </main>
            {!isMapPage && !isHomePage && <Footer />}
        </div>
    );
};

export default MainLayout;
