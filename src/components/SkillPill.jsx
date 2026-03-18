import { motion } from 'framer-motion';

const SkillPill = ({ children, tooltip }) => {
    return (
        <motion.div 
            className="tooltip-container"
            whileHover={{ scale: 1.02 }}
        >
            <span className="skill-pill px-3 py-1.5 text-sm font-medium bg-white/5 text-muted-foreground rounded-lg border border-white/5 inline-block cursor-default">
                {children}
            </span>
            {tooltip && (
                <div className="tooltip glass px-3 py-1.5 rounded-lg text-xs text-muted-foreground">
                    {tooltip}
                </div>
            )}
        </motion.div>
    );
};

export default SkillPill;