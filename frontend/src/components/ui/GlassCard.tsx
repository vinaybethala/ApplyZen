import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../services/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
    children,
    className,
    hover = true,
    ...props
}) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5, boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.25)' } : {}}
            transition={{ duration: 0.3 }}
            className={cn(
                "glass-card rounded-3xl p-6 overflow-hidden relative",
                className
            )}
            {...props}
        >
            {/* Decorative inner glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {children}
        </motion.div>
    );
};
