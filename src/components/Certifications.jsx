import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Certifications = () => {
    const certifications = [
        {
            title: "AWS Certified Cloud Practitioner (CLF-C02)",
            issuer: "Amazon Web Services",
            date: "Feb 2026",
            link: "#"
        },
        {
            title: "AWS Cloud Practitioner Essentials",
            issuer: "Amazon Web Services",
            date: "Nov 2025",
            link: "#"
        },
        {
            title: "Cybersecurity Fundamentals",
            issuer: "Palo Alto Networks",
            date: "Apr 2025",
            link: "#"
        }
    ];

    return (
        <section id="certifications" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 dot-pattern opacity-30" />

            <div className="max-w-3xl mx-auto px-6 relative z-10">
                <AnimatedSection delay={0.1} className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                        Certifications
                    </h2>
                    <p className="text-muted max-w-md mx-auto">
                        Professional certifications and credentials
                    </p>
                </AnimatedSection>

                <div className="space-y-3">
                    {certifications.map((cert, index) => (
                        <AnimatedSection key={index} delay={index * 0.1}>
                            <motion.a
                                href={cert.link}
                                whileHover={{ scale: 1.01, x: 4 }}
                                className="block glass-hover rounded-xl p-5 group hover-glow"
                            >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                        <Award className="text-muted-foreground" size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white group-hover:text-white transition-colors">
                                            {cert.title}
                                        </h3>
                                        <p className="text-sm text-muted">{cert.issuer}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-muted">{cert.date}</span>
                                    <ExternalLink className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                                </div>
                            </div>
                            </motion.a>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
