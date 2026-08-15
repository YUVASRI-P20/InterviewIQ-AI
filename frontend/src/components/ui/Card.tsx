import React from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  hoverEffect = true,
  glass = true,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-all duration-300',
        glass
          ? 'bg-slate-800/60 backdrop-blur-xl border-slate-700/60 shadow-xl shadow-black/20'
          : 'bg-slate-800 border-slate-700 text-slate-100',
        hoverEffect && 'hover:border-blue-500/40 hover:bg-slate-800/80 hover:shadow-2xl hover:shadow-blue-500/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
