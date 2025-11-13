import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C14.76,4.73 16.04,5.7 17.09,6.62L19.27,4.59C17.22,2.67 14.86,1.5 12.19,1.5C7.22,1.5 3.31,5.33 3.31,12C3.31,18.67 7.22,22.5 12.19,22.5C17.5,22.5 21.5,18.42 21.5,12.33C21.5,11.76 21.45,11.43 21.35,11.1Z" />
    </svg>
);
const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.32 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 12 2.04Z" />
    </svg>
);
const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" />
    </svg>
);
const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const GoalIcon1 = () => ( // ROI
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);
const GoalIcon2 = () => ( // Brand Authority
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);
const GoalIcon3 = () => ( // Sustainable Growth
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    </svg>
);


const FaqItem: React.FC<{ item: { question: string; answer: string }; isOpen: boolean; onClick: () => void; }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-dark-border">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-5 px-2"
            >
                <span className="text-lg font-medium text-dark-text">{item.question}</span>
                <svg
                    className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                }`}
            >
                <p className="text-dark-text-secondary pb-5 px-2 leading-relaxed">
                    {item.answer}
                </p>
            </div>
        </div>
    );
};


const Home: React.FC = () => {
    // State for FAQ section
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    // State for Contact Form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');

    const handleFaqToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate form submission
        setTimeout(() => {
            if (name && email && message) {
                console.log('Form Submitted:', { name, email, message });
                setStatus('submitted');
                setName('');
                setEmail('');
                setMessage('');
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        }, 1500);
    };

    const services = [
        { title: 'Google Ads', description: 'Capture high-intent customers actively searching for your products or services on Google.', icon: <GoogleIcon /> },
        { title: 'Facebook Ads', description: 'Reach a massive audience with precision targeting based on demographics, interests, and behaviors.', icon: <FacebookIcon /> },
        { title: 'Instagram Ads', description: 'Engage a visually-driven audience with compelling image and video ads on one of the most popular platforms.', icon: <InstagramIcon /> },
    ];
    
    const demoVideos = [
        { title: 'Campaign Setup Walkthrough', thumbnail: 'https://picsum.photos/seed/v1/500/300' },
        { title: 'Optimizing Ad Spend', thumbnail: 'https://picsum.photos/seed/v2/500/300' },
        { title: 'A/B Testing Creative', thumbnail: 'https://picsum.photos/seed/v3/500/300' },
    ];

    const goals = [
        { title: 'Maximize ROI', description: 'My primary goal is to ensure every dollar you spend on ads delivers a tangible, positive return on your investment.', icon: <GoalIcon1 /> },
        { title: 'Build Brand Authority', description: 'I craft campaigns that not only convert but also build your brand\'s reputation and authority in your niche.', icon: <GoalIcon2 /> },
        { title: 'Sustainable Growth', description: 'Beyond short-term wins, I focus on creating scalable ad strategies that support long-term, sustainable business growth.', icon: <GoalIcon3 /> },
    ];


    return (
        <div className="space-y-24">
            {/* Hero Section */}
            <section id="home" className="flex flex-col items-center text-center pt-8 md:pt-16">
                <h1 className="text-4xl md:text-6xl font-extrabold text-dark-text mb-4">
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">Umashankar</span>
                </h1>
                <p className="text-xl md:text-2xl text-dark-text-secondary max-w-3xl">
                    A Digital Marketing Expert specializing in driving growth with powerful Google, Facebook, and Instagram Ad campaigns.
                </p>
            </section>

            {/* Services Section */}
            <section id="services">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">My Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-dark-card p-8 rounded-2xl shadow-lg border border-dark-border text-center flex flex-col items-center transform transition duration-300 hover:scale-105 hover:border-brand-primary">
                            {service.icon}
                            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                            <p className="text-dark-text-secondary">{service.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Demo Videos Section */}
            <section id="demos">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Demo Videos</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {demoVideos.map((video, index) => (
                         <div key={index} className="bg-dark-card rounded-2xl shadow-lg border border-dark-border overflow-hidden group cursor-pointer">
                            <div className="relative">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <PlayIcon />
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-dark-text">{video.title}</h3>
                            </div>
                         </div>
                    ))}
                 </div>
            </section>

            {/* Goals Section */}
            <section id="goals">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Goals I Help You Achieve</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {goals.map((goal, index) => (
                        <div key={index} className="bg-dark-card p-8 rounded-2xl shadow-lg border border-dark-border text-center flex flex-col items-center">
                            {goal.icon}
                            <h3 className="text-2xl font-bold mb-3">{goal.title}</h3>
                            <p className="text-dark-text-secondary">{goal.description}</p>
                        </div>
                    ))}
                </div>
            </section>
            
            {/* FAQ Section */}
            <section id="faq">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-dark-card p-8 rounded-2xl shadow-lg border border-dark-border">
                        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary mb-8">Frequently Asked Questions</h2>
                        <div className="space-y-2">
                            {FAQ_DATA.map((item, index) => (
                                <FaqItem
                                    key={index}
                                    item={item}
                                    isOpen={openIndex === index}
                                    onClick={() => handleFaqToggle(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-dark-card p-8 rounded-2xl shadow-lg border border-dark-border">
                        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary mb-6">Contact Me</h2>
                        <p className="text-center text-dark-text-secondary mb-8">
                            Have a project in mind or want to learn more about my services? Let's talk.
                        </p>
                        
                        {status === 'submitted' && (
                            <div className="bg-green-500/20 border border-green-500 text-green-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                                <strong className="font-bold">Success!</strong>
                                <span className="block sm:inline"> Your message has been sent. I'll get back to you soon.</span>
                            </div>
                        )}
                        {status === 'error' && (
                             <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                                <strong className="font-bold">Error!</strong>
                                <span className="block sm:inline"> Please fill out all fields before submitting.</span>
                            </div>
                        )}
                        
                        <form onSubmit={handleContactSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-dark-text-secondary mb-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2.5 text-dark-text focus:ring-2 focus:ring-brand-primary focus:outline-none transition duration-300"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-dark-text-secondary mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2.5 text-dark-text focus:ring-2 focus:ring-brand-primary focus:outline-none transition duration-300"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-dark-text-secondary mb-2">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2.5 text-dark-text focus:ring-2 focus:ring-brand-primary focus:outline-none transition duration-300"
                                    required
                                ></textarea>
                            </div>
                            <div>
                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 text-white font-bold py-3 px-6 rounded-lg transition duration-300 disabled:opacity-50"
                                >
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;