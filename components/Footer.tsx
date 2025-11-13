import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-dark-card border-t border-dark-border mt-16">
            <div className="container mx-auto px-4 py-6 text-center text-dark-text-secondary">
                <p>&copy; {currentYear} Umashankar. All Rights Reserved.</p>
                <p className="text-sm mt-2">Driving Growth Through Data-Driven Digital Marketing.</p>
            </div>
        </footer>
    );
};

export default Footer;