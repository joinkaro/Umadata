import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-dark-card p-8 rounded-2xl shadow-lg border border-dark-border">
                <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary mb-6">About Me</h2>
                <div className="space-y-4 text-dark-text-secondary leading-relaxed">
                    <p>
                        Hello! I'm Umashankar, a passionate and results-oriented digital marketing specialist with a strong focus on paid advertising. My expertise lies in creating, managing, and optimizing ad campaigns across Google Ads, Facebook Ads, and Instagram Ads to help businesses achieve their growth objectives.
                    </p>
                    <p>
                        With a data-driven approach, I dive deep into analytics to understand customer behavior and market trends. This allows me to craft compelling ad strategies that not only reach the right audience but also resonate with them, driving conversions and maximizing return on investment (ROI).
                    </p>
                    <p>
                        My goal is simple: to help your business succeed in the digital landscape. Whether you're looking to generate leads, increase sales, or build brand awareness, I am committed to delivering measurable results and building long-lasting partnerships.
                    </p>
                    <p>
                        Let's connect and discuss how we can elevate your brand's digital presence together.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;