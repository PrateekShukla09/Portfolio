import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Flame, TrendingUp, ExternalLink } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Achievements = () => {
    const achievements = [
        {
            title: 'Algorithmic Problem Solving',
            platform: 'LeetCode',
            period: 'Present',
            stats: [
                { icon: Target, label: 'Problems', value: '200+' },
                { icon: Trophy, label: 'Medium', value: '100+' },
                { icon: Trophy, label: 'Hard', value: '20+' },
                { icon: Flame, label: 'Streak', value: '30+ days' },
            ],
            description: [
                'Solved 200+ DSA problems across 15+ topics',
                'Completed 100+ Medium and 20+ Hard problems',
                'Maintained a 30+ day coding streak',
                'Achieved top 20% global ranking in weekly contests'
            ],
            link: 'https://leetcode.com/u/PrateekShukla/'
        }
    ];

    return (
        <section id="achievements" className="py-24 relative overflow-hidden bg-surface/50">
            <div className="absolute inset-0 dot-pattern opacity-30" />

            <div className="max-w-3xl mx-auto px-6 relative z-10">
                <AnimatedSection delay={0.1} className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                        Achievements
                    </h2>
                    <p className="text-muted max-w-md mx-auto">
                        Milestones in my coding journey
                    </p>
                </AnimatedSection>

                <div className="space-y-4">
                    {achievements.map((achievement, index) => (
                        <AnimatedSection
                            key={index}
                            delay={index * 0.1}
                            className="glass rounded-xl p-6 hover-glow"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                            <TrendingUp className="text-muted-foreground" size={20} />
                                        </div>
                                        <span className="text-sm text-muted">{achievement.period}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                                    <p className="text-muted-foreground font-medium">{achievement.platform}</p>
                                </div>
                                <a
                                    href={achievement.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all"
                                >
                                    View Profile
                                    <ExternalLink size={14} />
                                </a>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                                {achievement.stats.map((stat, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="bg-white/5 rounded-lg p-3 text-center"
                                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <stat.icon className="mx-auto mb-1.5 text-muted-foreground" size={18} />
                                        <div className="text-lg font-semibold text-white">{stat.value}</div>
                                        <div className="text-xs text-muted">{stat.label}</div>
                                    </motion.div>
                                ))}
                            </div>

                            <ul className="space-y-2">
                                {achievement.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-muted text-sm">
                                        <span className="w-1 h-1 rounded-full bg-white/30 mt-2 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
