import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface NavigationItemProps {
  icon: LucideIcon;
  isActive?: boolean;
  onClick: () => void;
  label?: string;
}

interface NavigationProps {
  items: NavigationItemProps[];
  className?: string;
}

const NavigationItem: React.FC<NavigationItemProps> = ({
  icon: Icon,
  isActive = false,
  onClick,
  label
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200',
        isActive 
          ? 'bg-gray-500 hover:bg-gray-600' 
          : 'bg-[#202020] hover:bg-gray-700'
      )}
      title={label}
    >
      <Icon className="w-5 h-5 text-white" />
    </button>
  );
};

const Navigation: React.FC<NavigationProps> = ({ items, className }) => {
  return (
    <div className={cn(
      'w-[60px] bg-black rounded-[28px] flex flex-col items-center justify-center py-4 space-y-3',
      className
    )}>
      {items.map((item, index) => (
        <NavigationItem key={index} {...item} />
      ))}
    </div>
  );
};

export default Navigation;
