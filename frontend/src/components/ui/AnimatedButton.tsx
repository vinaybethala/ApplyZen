import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../services/utils';

interface AnimatedButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    isLoading?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
    children,
    className,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    disabled,
    ...props
}) => {
    const variants = {
        primary: 'btn-gradient text-white shadow-lg shadow-brand-indigo/20',
        secondary: 'bg-white/10 text-white backdrop-blur-sm border border-white/10 hover:bg-white/20',
        outline: 'bg-transparent border-2 border-brand-indigo text-white hover:bg-brand-indigo/10',
        ghost: 'bg-transparent text-slate-300 hover:text-white hover:bg-white/5',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading || disabled}
            className={cn(
                'rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 font-semibold',
                variants[variant],
                sizes[size],
                fullWidth && 'w-full',
                (isLoading || disabled) && 'opacity-50 cursor-not-allowed',
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};
