import React from "react";
import { motion } from "framer-motion";
import { 
    SiJavascript, SiCplusplus, SiPython, SiReact, SiNodedotjs, 
    SiExpress, SiMongodb, SiMysql, SiTailwindcss, SiGit, 
    SiAmazonwebservices, SiNextdotjs, SiSocketdotio 
} from "react-icons/si";
import { 
    Code2, Database, Server, Cloud, Brain, GitBranch, 
    Sparkles, Shield, Zap, Layers 
} from "lucide-react";

const TechStackPremium = () => {
    const skillGroups = [
        {
            title: "Core",
            items: [
                { name: "JavaScript", level: "Expert" },
                { name: "Python", level: "Proficient" },
                { name: "C++", level: "Proficient" },
                { name: "SQL", level: "Proficient" },
            ]
        },
        {
            title: "MERN Stack",
            items: [
                { name: "React.js", level: "Expert" },
                { name: "Node.js", level: "Expert" },
                { name: "Express", level: "Proficient" },
                { name: "MongoDB", level: "Proficient" },
            ]
        },
        {
            title: "Modern Web",
            items: [
                { name: "Next.js", level: "Intermediate" },
                { name: "Tailwind CSS", level: "Expert" },
                { name: "REST APIs", level: "Proficient" },
                { name: "Real-time Systems", level: "Intermediate" },
            ]
        },
        {
            title: "AI & DSA",
            items: [
                { name: "AI/ML Integration", level: "Intermediate" },
                { name: "Data Structures", level: "Expert" },
                { name: "Algorithms", level: "Expert" },
                { name: "System Design", level: "Intermediate" },
            ]
        },
        {
            title: "Tools & Cloud",
            items: [
                { name: "Git/GitHub", level: "Proficient" },
                { name: "AWS", level: "Basic" },
                { name: "JWT Auth", level: "Proficient" },
                { name: "Socket.io", level: "Intermediate" },
            ]
        }
    ];

    const getLevelColor = (level) => {
        switch(level) {
            case "Expert": return "text-white bg-white/10";
            case "Proficient": return "text-muted-foreground bg-white/5";
            default: return "text-muted-foreground/70 bg-white/[0.02]";
        }
    };

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 dot-pattern opacity-40" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] rounded-full blur-3xl" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Technical Skills
                    </h2>
                    <p className="text-muted max-w-lg mx-auto">
                        A curated set of technologies I use to build scalable applications
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skillGroups.map((group, groupIndex) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <div className="glass rounded-2xl p-6 h-full hover:bg-white/[0.04] transition-all duration-300">
                                <div className="flex items-center justify-between mb-5">
                                    <h3 className="text-lg font-semibold text-white">
                                        {group.title}
                                    </h3>
                                    <span className="text-xs text-muted-foreground">
                                        {group.items.length} skills
                                    </span>
                                </div>
                                
                                <div className="space-y-2.5">
                                    {group.items.map((item, itemIndex) => (
                                        <div 
                                            key={itemIndex}
                                            className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            <span className="text-sm font-medium text-muted-foreground group-hover:text-white transition-colors">
                                                {item.name}
                                            </span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${getLevelColor(item.level)}`}>
                                                {item.level}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Skills Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-8 flex flex-wrap justify-center gap-2"
                >
                    {["WebRTC", "Figma", "MySQL", "Docker", "Express.js"].map((skill, i) => (
                        <span 
                            key={i}
                            className="px-3 py-1.5 text-xs font-medium text-muted-foreground/60 bg-white/[0.02] rounded-full border border-white/5 hover:border-white/10 transition-all cursor-default"
                        >
                            {skill}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TechStackPremium;
