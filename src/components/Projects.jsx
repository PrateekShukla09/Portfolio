import React, { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ExternalLink, Github, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const Projects = () => {
    const [nav1, setNav1] = useState(null);
    const [nav2, setNav2] = useState(null);
    const slider1 = useRef(null);
    const slider2 = useRef(null);

    useEffect(() => {
        setNav1(slider1.current);
        setNav2(slider2.current);
    }, []);

    const projects = [
        {
            title: 'DSA Profiler with LLM Integration',
            description: 'Engineered an AI Smart Progress Analyzer via Google Gemini LLM (2.5-Flash) to generate personalized 14-day improvement plans based on performance analytics',
            image: '/DSA-Profiler.png',
            tech: ['React', 'Node.js', 'LLM'],
            links: {
                demo: '#',
                github: 'https://github.com/PrateekShukla09/DSAProfiler/tree/main'
            }
        },
        {
            title: 'Stock Trading Platform with AI',
            description: 'A stock trading platform with built-in AI that automatically evaluates news sentiment for your purchased stocks.',
            image: '/Zerodha.png',
            tech: ['React', 'Node.js', 'AI/ML'],
            links: {
                demo: '#',
                github: 'https://github.com/PrateekShukla09/Stock_TradingPlatform'
            }
        },
        {
            title: 'Looply – The ChiTChaT WebApp',
            description: 'A comprehensive dashboard for managing online stores, inventory, and sales analytics.',
            image: '/Looply.png',
            tech: ['React', 'MongoDB', 'Express'],
            links: { demo: 'https://looply-the-chi-t-cha-t-web-app.vercel.app', github: 'https://github.com/PrateekShukla09/Looply-The-ChiTChaT_WebAPP' }
        },
        {
            title: 'ExoPlanet Hunter',
            description: 'An ML-powered classifier that predicts whether a celestial object is an exoplanet using astrophysical features.',
            image: '/ExoPlanet.png',
            tech: ['Python', 'Machine Learning'],
            links: { demo: '#', github: 'https://github.com/PrateekShukla09/ExoPlanet_Hunter' }
        }
    ];

    const settingsMain = {
        dots: true,
        infinite: true,
        speed: 700,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        asNavFor: nav2,
        autoplay: true,
        autoplaySpeed: 5000,
        cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
        customPaging: () => (
            <div className="w-1.5 h-1.5 bg-white/20 rounded-full mt-4 hover:bg-white/50 transition-colors cursor-pointer" />
        ),
    };

    const settingsThumbs = {
        dots: false,
        infinite: true,
        speed: 700,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        asNavFor: nav1,
        fade: true,
        cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
    };

    const next = () => slider1.current.slickNext();
    const previous = () => slider1.current.slickPrev();

    return (
        <section id="projects" className="py-24 relative overflow-hidden min-h-screen flex flex-col justify-center">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute top-[10%] left-[-5%] w-[30%] h-[30%] bg-white/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-white/5 rounded-full blur-[100px]" />

            <AnimatedSection className="text-center mb-12 relative z-10 px-6" delay={0.1}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                    Featured Work
                </h2>
                <p className="text-muted max-w-md mx-auto">
                    A selection of projects I've worked on
                </p>
            </AnimatedSection>

            {/* Background Slider */}
            <div className="absolute inset-0 z-0 opacity-10 blur-[80px] scale-110 pointer-events-none">
                <Slider {...settingsThumbs} ref={slider2}>
                    {projects.map((project, index) => (
                        <div key={index} className="w-full h-screen">
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </Slider>
            </div>

            {/* Main Card */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
                <div className="relative mx-auto w-full group">
                    <button
                        onClick={previous}
                        className="absolute left-0 top-1/2 -translate-x-12 -translate-y-1/2 z-30 p-3 rounded-full glass text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 hidden md:block"
                        aria-label="Previous"
                    >
                        <ArrowLeft size={22} />
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 translate-x-12 -translate-y-1/2 z-30 p-3 rounded-full glass text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 hidden md:block"
                        aria-label="Next"
                    >
                        <ArrowRight size={22} />
                    </button>

                    <div className="glass rounded-2xl overflow-hidden hover-glow">
                        <Slider {...settingsMain} ref={slider1}>
                            {projects.map((project, index) => (
                                <div key={index} className="relative w-full aspect-[16/9] outline-none group">
                                    <div className="relative w-full h-full overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 md:p-10">
                                            <motion.div
                                                initial={{ y: 20, opacity: 0 }}
                                                whileInView={{ y: 0, opacity: 1 }}
                                                transition={{ duration: 0.4 }}
                                                className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                                            >
                                                <div className="flex flex-wrap gap-2 mb-3">
                                                    {project.tech.map((t, i) => (
                                                        <motion.span 
                                                            key={i} 
                                                            className="px-3 py-1 text-xs font-medium bg-white/10 text-white/80 rounded-full border border-white/10"
                                                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                                                        >
                                                            {t}
                                                        </motion.span>
                                                    ))}
                                                </div>
                                                
                                                <h3 className="text-xl md:text-3xl font-bold text-white mb-2 heading-hover">{project.title}</h3>
                                                <p className="text-muted mb-5 text-sm md:text-base max-w-xl">{project.description}</p>

                                                <div className="flex flex-wrap items-center gap-3">
                                                    <motion.a
                                                        href={project.links.demo}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-primary px-5 py-2.5 bg-white text-black text-sm font-medium rounded-full flex items-center gap-2"
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.98 }}
                                                    >
                                                        <ExternalLink size={16} />
                                                        Demo
                                                    </motion.a>
                                                    <motion.a
                                                        href={project.links.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-secondary px-5 py-2.5 glass text-white text-sm font-medium rounded-full flex items-center gap-2"
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.98 }}
                                                    >
                                                        <Github size={16} />
                                                        Code
                                                    </motion.a>
                                                </div>
                                            </motion.div>
                                        </div>
                                        
                                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/10 rounded-2xl transition-all duration-500 pointer-events-none" />
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
