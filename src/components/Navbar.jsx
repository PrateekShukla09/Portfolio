import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('about');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = ['about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
        
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100;
            
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'py-3' : 'py-5'
        }`}>
            <div className="max-w-5xl mx-auto px-6">
                <div className={`glass rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${
                    scrolled ? 'shadow-lg shadow-black/20' : ''
                }`}>
                    <a href="#" className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden group">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.2 }}
                            >
                                <span className="text-white font-semibold text-sm">P</span>
                            </motion.div>
                        </div>
                        <span className="text-white font-medium hidden sm:block">Prateek</span>
                    </a>

                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href.replace('#', '');
                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`nav-link px-4 py-2 text-sm relative ${
                                        isActive ? 'text-white' : 'text-muted'
                                    }`}
                                >
                                    <span className={isActive ? 'font-medium' : ''}>{item.name}</span>
                                    <span className={`absolute bottom-1 left-4 right-4 h-px bg-white/20 transition-all duration-300 ${isActive ? 'scale-100' : 'scale-x-0'}`} />
                                </a>
                            );
                        })}
                    </div>

                    <div className="hidden md:flex items-center gap-2">
                        <motion.a
                            href="https://github.com/PrateekShukla09"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-muted hover:text-white transition-colors"
                            aria-label="GitHub"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Github size={18} />
                        </motion.a>
                        <motion.a
                            href="https://www.linkedin.com/in/prateek-shukla09-a451b6243"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-muted hover:text-white transition-colors"
                            aria-label="LinkedIn"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Linkedin size={18} />
                        </motion.a>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-muted hover:text-white"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden mx-4 mt-2 glass rounded-2xl overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navItems.map((item) => {
                                const isActive = activeSection === item.href.replace('#', '');
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`block px-4 py-3 transition-colors ${
                                            isActive ? 'text-white font-medium' : 'text-muted'
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                );
                            })}
                            <div className="flex gap-2 pt-4 border-t border-white/10">
                                <a
                                    href="https://github.com/PrateekShukla09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-muted hover:text-white border border-white/10 rounded-lg transition-all hover:bg-white/5"
                                >
                                    <Github size={18} />
                                </a>
                                <a
                                    href="https://linkedin.com/in/prateek-shukla"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-muted hover:text-white border border-white/10 rounded-lg transition-all hover:bg-white/5"
                                >
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;