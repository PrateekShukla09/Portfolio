import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Hero = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
            <div className="absolute inset-0 grid-pattern opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="text-center">
                    <AnimatedSection delay={0} className="mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
                            <span className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
                            <span className="text-sm text-muted">Available for opportunities</span>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1} className="mb-10">
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            <span className="text-muted">Full-Stack Code.</span>
                            <br />
                            <span className="text-white">Machine Learning Heart.</span>
                        </h1>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2} className="mb-10">
                        <p className="text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed">
                            Hi, I'm <span className="text-white font-medium">Prateek Shukla</span> — Designing and deploying intelligent systems that leverage Large Language Models to solve real-world problems. From optimized data pipelines to intuitive frontend interfaces.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.3} className="mb-16">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <motion.a
                                href="#experience"
                                className="btn-primary px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                View Experience
                                <motion.span
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </motion.span>
                            </motion.a>
                            
                            <div className="flex items-center gap-3">
                                <motion.a
                                    href="https://github.com/PrateekShukla09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary p-4 glass rounded-full"
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Github className="w-5 h-5 text-muted hover:text-white transition-colors" />
                                </motion.a>
                                <motion.a
                                    href="https://www.linkedin.com/in/prateek-shukla09-a451b6243"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary p-4 glass rounded-full"
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Linkedin className="w-5 h-5 text-muted hover:text-white transition-colors" />
                                </motion.a>
                            </div>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.4} className="flex items-center justify-center gap-8 md:gap-16">
                        <motion.div 
                            className="text-center"
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="text-3xl md:text-4xl font-bold text-white">200+</div>
                            <div className="text-sm text-muted mt-1">DSA Problems</div>
                        </motion.div>
                        <div className="w-px h-12 bg-white/10" />
                        <motion.div 
                            className="text-center"
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="text-3xl md:text-4xl font-bold text-white">15+</div>
                            <div className="text-sm text-muted mt-1">Projects</div>
                        </motion.div>
                        <div className="w-px h-12 bg-white/10 hidden md:block" />
                        <motion.div 
                            className="text-center hidden md:block"
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="text-3xl md:text-4xl font-bold text-white">Top 20%</div>
                            <div className="text-sm text-muted mt-1">LeetCode Ranking</div>
                        </motion.div>
                    </AnimatedSection>
                </div>
            </div>

            <AnimatedSection delay={0.8} className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-2 rounded-full bg-white/40"
                    />
                </div>
            </AnimatedSection>
        </section>
    );
};

export default Hero;