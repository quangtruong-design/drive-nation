'use client';

import React from 'react';

interface BackButtonProps {
  onClick?: () => void;
  className?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ onClick, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Red Glowing Button with ESC */}
      <button 
        onClick={onClick}
        className="relative px-4 py-2 bg-red-600 rounded-[12px] text-red-300 font-bold text-sm shadow-[0_0_20px_rgba(220,38,38,0.6)] hover:shadow-[0_0_25px_rgba(220,38,38,0.8)] transition-all duration-200"
      >
        ESC
      </button>
      
      {/* BACK Text */}
      <span className="text-white font-bold text-sm tracking-wider">BACK</span>
    </div>
  );
};

export default BackButton;
