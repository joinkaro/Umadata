import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { Page } from '../types';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';
import DownloadIcon from './icons/DownloadIcon';

interface HeaderProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const handleNavClick = (page: Page) => {
      setActivePage(page);
      setIsMenuOpen(false);
    }

    return (
        <header className="bg-dark-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-md shadow-brand-accent/10">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
                        <DownloadIcon className="w-8 h-8 text-brand-primary" />
                        <span className="text-2xl font-bold text-dark-text tracking-tight">Umashankar</span>
                    </div>

                    <nav className="hidden md:flex items-center space-x-8">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.page}
                                onClick={() => handleNavClick(link.page)}
                                className={`text-lg font-medium transition-colors duration-300 ${
                                    activePage === link.page
                                        ? 'text-brand-primary'
                                        : 'text-dark-text-secondary hover:text-dark-text'
                                }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </nav>

                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-dark-text">
                            {isMenuOpen ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`absolute top-20 left-0 w-full bg-dark-card md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <nav className="flex flex-col items-center py-4 space-y-4">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.page}
                            onClick={() => handleNavClick(link.page)}
                            className={`text-lg font-medium py-2 ${
                                activePage === link.page ? 'text-brand-primary' : 'text-dark-text-secondary'
                            }`}
                        >
                            {link.name}
                        </button>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;