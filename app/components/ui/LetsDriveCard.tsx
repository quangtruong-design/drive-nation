'use client';

import React from 'react';
import Image from 'next/image';

interface LetsDriveCardProps {
  onClick?: () => void;
  className?: string;
}

const LetsDriveCard: React.FC<LetsDriveCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[600px] h-[300px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,206,0,0.3)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container - Rectangle 22 */}
      <div className="absolute inset-0 bg-[rgba(183,183,183,0.5)] backdrop-blur-[5px] rounded-[10px] overflow-hidden transition-all duration-300 hover:bg-[rgba(183,183,183,0.6)]">
        
        {/* Background Image - Lets Drive SVG */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full relative">
            <Image
              src="/images/letsdrive.svg"
              alt="Let&apos;s Drive"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Black Overlay - Rectangle 32 */}
        <div className="absolute left-[-0.67%] right-[-0.67%] top-[76.67%] bottom-0 bg-black"></div>

        {/* LET&apos;S DRIVE Text */}
        <div className="absolute left-0 right-[42.78%] top-[81.33%] bottom-[10.16%] w-full flex items-center justify-center">
          <h2 className="font-black text-[20px] text-center leading-[28px] text-[#FFCE00] tracking-wider w-full">
            LET&apos;S DRIVE
          </h2>
        </div>

        {/* Drive Fast, Rule the Streets! Text */}
        <div className="absolute bottom-[10px] w-full left-[50%] transform -translate-x-1/2 flex items-center justify-center">
          <p className="font-normal text-[12px] w-full text-center leading-[16px] text-white">
            Drive Fast, Rule the Streets!
          </p>
        </div>
      </div>
    </div>
  );
};

export default LetsDriveCard;
