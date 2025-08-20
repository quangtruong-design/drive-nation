import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'news' | 'game-mode';
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  variant = 'default',
  hover = true,
  className,
  children,
  ...props
}) => {
  const baseClasses = 'relative overflow-hidden transition-all duration-200';
  
  const variants = {
    default: 'bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px]',
    news: 'bg-black/20 backdrop-blur-md border border-white/20 rounded-[20px] hover:bg-black/30 hover:border-white/30',
    'game-mode': 'bg-gray-300/80 border border-gray-400/50 rounded-lg hover:bg-gray-400/80'
  };
  
  const hoverClasses = hover ? 'hover:scale-105 hover:shadow-lg' : '';
  
  return (
    <div
      className={cn(
        baseClasses,
        variants[variant],
        hoverClasses,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
