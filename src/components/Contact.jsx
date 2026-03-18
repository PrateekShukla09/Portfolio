import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Contact = () => {
    const socials = [
        { 
            icon: Github, 
            href: 'https://github.com/PrateekShukla09', 
            label: 'GitHub',
            description: 'View my code'
        },
        { 
            icon: Linkedin, 
            href: 'https://www.linkedin.com/in/prateek-shukla09-a451b6243', 
            label: 'LinkedIn',
            description: 'Connect with me'
        },
        { 
            icon: Mail, 
            href: 'mailto:18prateek.shukla@gmail.com', 
            label: 'Email',
            description: 'Get in touch'
        },
    ];

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />

            <div className="max-w-3xl mx-auto px-6 relative z-10">
                <AnimatedSection delay={0.1} className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                        Let's Connect
                    </h2>
                    <p className="text-muted max-w-md mx-auto mb-6">
                        I'm always open to discussing new opportunities and ideas.
                    </p>

                    <motion.a
                        href="mailto:18prateek.shukla@gmail.com"
                        className="btn-primary inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Mail size={20} />
                        Say Hello
                        <ArrowUpRight size={16} />
                    </motion.a>
                </AnimatedSection>

                <AnimatedSection delay={0.2} className="flex flex-wrap justify-center gap-3 mb-12">
                    {socials.map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-hover rounded-xl p-4 flex items-center gap-4 min-w-[180px] hover-glow"
                            whileHover={{ scale: 1.02, x: 4 }}
                        >
                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                <social.icon className="text-muted-foreground" size={20} />
                            </div>
                            <div>
                                <div className="font-medium text-white">{social.label}</div>
                                <div className="text-xs text-muted">{social.description}</div>
                            </div>
                        </motion.a>
                    ))}
                </AnimatedSection>

                <AnimatedSection delay={0.3} className="border-t border-white/10 pt-6 text-center">
                    <p className="text-muted-foreground text-sm">
                        Built with React, Tailwind CSS & Framer Motion
                    </p>
                    <p className="text-muted-foreground/60 text-xs mt-1">
                        © {new Date().getFullYear()} Prateek Shukla
                    </p>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default Contact;
