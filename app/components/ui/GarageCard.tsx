'use client';

import React from 'react';
import Image from 'next/image';

interface GarageCardProps {
  onClick?: () => void;
  className?: string;
}

const GarageCard: React.FC<GarageCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[280px] h-[300px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-white rounded-[10px] overflow-hidden transition-all duration-300 hover:bg-gray-50">
        
        {/* Background Image - Garage SVG */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full relative">
            <Image
              src="/images/garage.svg"
              alt="Garage"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Black Overlay at Bottom */}
        <div className="absolute left-0 right-0 bottom-0 h-[60px] bg-white"></div>

        {/* GARAGE Text - In White Box */}
        <div className="absolute bottom-0 left-0 right-0 h-[72px] flex items-center justify-center">
          <h2 className="font-black text-[20px] leading-[28px] text-black tracking-wider">
            GARAGE
          </h2>
        </div>
      </div>
    </div>
  );
};

export default GarageCard;
