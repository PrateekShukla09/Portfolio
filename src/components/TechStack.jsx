import React from "react";
import { motion } from "framer-motion";
import { 
    SiJavascript, SiCplusplus, SiPython, SiReact, SiNodedotjs, 
    SiExpress, SiMongodb, SiMysql, SiTailwindcss, SiGit, 
    SiAmazonwebservices, SiNextdotjs, SiFigma 
} from "react-icons/si";
import { 
    Code2, Database, Server, Cloud, Brain, GitBranch, Terminal 
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const TechStack = () => {
    const skills = [
        {
            category: "Languages",
            icon: Code2,
            skills: [
                { name: "JavaScript", level: "Advanced" },
                { name: "Python", level: "Advanced" },
                { name: "C++", level: "Intermediate" },
                { name: "SQL", level: "Advanced" },
                { name: "C", level: "Intermediate" }
            ]
        },
        {
            category: "Frontend",
            icon: Terminal,
            skills: [
                { name: "React.js", level: "Advanced" },
                { name: "Next.js", level: "Intermediate" },
                { name: "Tailwind CSS", level: "Advanced" },
                { name: "REST APIs", level: "Advanced" }
            ]
        },
        {
            category: "Backend",
            icon: Server,
            skills: [
                { name: "Node.js", level: "Advanced" },
                { name: "Express.js", level: "Advanced" },
                { name: "MongoDB", level: "Advanced" },
                { name: "MySQL", level: "Intermediate" }
            ]
        },
        {
            category: "Specializations",
            icon: Brain,
            skills: [
                { name: "AI/ML Integration", level: "Intermediate" },
                { name: "DSA", level: "Advanced" },
                { name: "System Design", level: "Intermediate" },
                { name: "Real-time Systems", level: "Intermediate" }
            ]
        },
        {
            category: "Tools & Cloud",
            icon: Cloud,
            skills: [
                { name: "Git/GitHub", level: "Advanced" },
                { name: "AWS", level: "Basic" },
                { name: "JWT Auth", level: "Advanced" },
                { name: "Socket.io", level: "Intermediate" },
                { name: "WebRTC", level: "Basic" }
            ]
        }
    ];

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <AnimatedSection className="text-center mb-14" delay={0.1}>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 heading-hover cursor-default">
                        Technical Skills
                    </h2>
                    <p className="text-muted max-w-md mx-auto">
                        Technologies and domains I work with
                    </p>
                </AnimatedSection>

                <div className="space-y-4">
                    {skills.map((group, groupIndex) => (
                        <AnimatedSection 
                            key={group.category} 
                            delay={groupIndex * 0.08}
                            className="glass rounded-xl p-5 hover-glow"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                    <group.icon size={16} className="text-muted-foreground" />
                                </div>
                                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
                                    {group.category}
                                </h3>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill, skillIndex) => (
                                    <motion.div 
                                        key={skillIndex}
                                        className="tooltip-container"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <span className="skill-pill px-3 py-1.5 text-sm font-medium bg-white/5 text-muted-foreground rounded-lg border border-white/5 inline-block cursor-default">
                                            {skill.name}
                                        </span>
                                        <div className="tooltip glass px-3 py-1.5 rounded-lg text-xs text-muted-foreground">
                                            {skill.level} proficiency
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;