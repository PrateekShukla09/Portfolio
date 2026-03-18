import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Experience = () => {
    const experiences = [
        {
            title: 'Event Operations Volunteer',
            organization: 'TEDxKIET',
            period: 'Apr 2025',
            location: 'Ghaziabad, UP',
            description: [
                'Facilitated cross-functional communication between logistics, operations, and technical teams for 500+ attendees',
                'Managed real-time challenges and speaker coordination',
                'Improved attendee flow and registration efficiency'
            ]
        }
    ];

    return (
        <section id="experience" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30" />

            <div className="max-w-3xl mx-auto px-6 relative z-10">
                <AnimatedSection delay={0.1} className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                        Experience & Volunteering
                    </h2>
                    <p className="text-muted max-w-md mx-auto">
                        Contributing to meaningful events and building connections
                    </p>
                </AnimatedSection>

                <div className="space-y-4">
                    {experiences.map((exp, index) => (
                        <AnimatedSection
                            key={index}
                            delay={index * 0.1}
                            className="glass rounded-xl p-6 hover-glow"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                <div>
                                    <span className="inline-block px-3 py-1 text-xs font-medium bg-white/5 text-muted rounded-full mb-3">
                                        Volunteering
                                    </span>
                                    <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                                    <p className="text-muted-foreground font-medium">{exp.organization}</p>
                                </div>
                                <div className="flex flex-col gap-1 text-sm text-muted">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} />
                                        <span>{exp.period}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} />
                                        <span>{exp.location}</span>
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-2">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-muted text-sm">
                                        <span className="w-1 h-1 rounded-full bg-white/30 mt-2 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </AnimatedSection>
                    ))}
                </div>

                <AnimatedSection delay={0.2} className="mt-6 p-4 border border-dashed border-white/10 rounded-xl text-center">
                    <p className="text-muted-foreground text-sm">More experiences coming soon...</p>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default Experience;
