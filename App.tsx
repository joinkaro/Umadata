
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Faq from './components/Faq';
import { Page } from './types';

const App: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('home');

    const renderPage = () => {
        switch (activePage) {
            case 'home':
                return <Home />;
            case 'about':
                return <About />;
            default:
                return <Home />;
        }
    };

    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Header activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

export default App;