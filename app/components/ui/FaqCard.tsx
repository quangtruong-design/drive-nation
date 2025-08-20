'use client';

import React from 'react';
import Image from 'next/image';

interface FaqCardProps {
  onClick?: () => void;
  className?: string;
}

const FaqCard: React.FC<FaqCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[190px] h-[230px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,206,0,0.4)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 top-0 bg-[#FFCE00] rounded-[10px] overflow-hidden transition-all duration-300 hover:bg-[#FFD700]">
        
        {/* FAQ Icon - Higher Position */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
          <Image
            src="/images/faq-icon.svg"
            alt="FAQ"
            width={164}
            height={165}
            className="w-[164px] h-[165px]"
            priority
          />
        </div>

        {/* White Box at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[72px] bg-white"></div>

        {/* HELP Text - In White Box */}
        <div className="absolute bottom-0 left-0 right-0 h-[72px] flex items-center justify-center">
          <h2 className="font-black text-[20px] leading-[28px] text-black tracking-wider">
            HELP
          </h2>
        </div>
      </div>
    </div>
  );
};

export default FaqCard;
