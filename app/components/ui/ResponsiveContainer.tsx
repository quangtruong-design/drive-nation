import React from 'react';
import { cn } from '@/lib/utils';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'main' | 'sidebar' | 'content';
}

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className,
  variant = 'main'
}) => {
  const baseClasses = 'relative w-full h-full';
  
  const variants = {
    main: 'min-h-screen overflow-hidden',
    sidebar: 'w-24 md:w-24 lg:w-24',
    content: 'left-32 right-32 md:left-24 md:right-24 lg:left-32 lg:right-32'
  };
  
  return (
    <div
      className={cn(
        baseClasses,
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
};

export default ResponsiveContainer;
