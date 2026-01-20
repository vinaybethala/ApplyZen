import React from 'react';
import { cn } from '../../services/utils';

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export const GlassInput: React.FC<GlassInputProps> = ({
    label,
    error,
    icon,
    className,
    ...props
}) => {
    return (
        <div className="space-y-2 w-full">
            {label && (
                <label className="text-sm font-medium text-slate-300 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-indigo transition-colors">
                        {icon}
                    </div>
                )}
                <input
                    className={cn(
                        "w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 outline-none transition-all duration-300",
                        "focus:border-brand-indigo/50 focus:bg-white/10 focus:ring-4 focus:ring-brand-indigo/10 text-white placeholder:text-slate-500",
                        icon && "pl-12",
                        error && "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-xs text-red-400 ml-1">{error}</p>
            )}
        </div>
    );
};
