'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface RightSidebarProps {
  onUserClick?: () => void;
  onXIconClick?: () => void;
  onYouTubeClick?: () => void;
  onCustomerClick?: () => void;
  onPowerClick?: () => void;
}

const RightSidebar: React.FC<RightSidebarProps> = ({
  onUserClick,
  onXIconClick,
  onYouTubeClick,
  onCustomerClick,
  onPowerClick
}) => {
  const [showQR, setShowQR] = useState(false);

  return (
    <>
      <div className="absolute right-0 top-0 w-20 md:w-24 h-full">
        {/* Background with backdrop blur */}
        <div className="absolute inset-0 bg-gray-300/10 backdrop-blur-[5px] rounded-r-[40px]"></div>
        
        {/* User Profile - Yellow */}
        <div className="absolute top-[21px] left-[18px] md:left-[18px]">
          <button
            onClick={onUserClick}
            className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-full flex items-center justify-center relative hover:bg-yellow-400 transition-colors"
          >
            <Image
              src="/images/user-yellow-background.svg"
              alt="User Profile"
              width={60}
              height={60}
              className="w-full h-full"
            />
          </button>
        </div>

        {/* X Icon Pattern */}
        <div className="absolute top-[274px] left-[20px] md:left-[29px]">
          <button 
            onClick={onXIconClick}
            onMouseEnter={() => setShowQR(true)}
            onMouseLeave={() => setShowQR(false)}
            className="w-[32px] h-[32px] md:w-[39px] md:h-[39px] flex items-center justify-center"
          >
            <Image
              src="/images/x-icon.svg"
              alt="X Icon"
              width={39}
              height={39}
              className="w-full h-full"
            />
          </button>
        </div>

        {/* YouTube Icon */}
        <div className="absolute top-1/2 left-[18px] md:left-[26px] transform -translate-y-1/2">
          <button 
            onClick={onYouTubeClick}
            className="w-[38px] h-[27px] md:w-[45px] md:h-[32px] flex items-center justify-center"
          >
            <Image
              src="/images/youtube.svg"
              alt="YouTube"
              width={45}
              height={32}
              className="w-full h-full icon-hover-gray"
            />
          </button>
        </div>

        {/* Customer Icon */}
        <div className="absolute top-[455px] left-[22px] md:left-[31px]">
          <button 
            onClick={onCustomerClick}
            className="w-[30px] h-[32px] md:w-[36px] md:h-[38px] flex items-center justify-center"
          >
            <Image
              src="/images/customer.svg"
              alt="Customer Support"
              width={36}
              height={38}
              className="w-full h-full icon-hover-gray"
            />
          </button>
        </div>

        {/* Power Button - anchored bottom center */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <button
            onClick={onPowerClick}
            className="w-[42px] h-[42px] md:w-[50px] md:h-[50px] rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors"
          >
            <Image
              src="/images/power-button.svg"
              alt="Power"
              width={50}
              height={50}
              className="w-full h-full"
            />
          </button>
        </div>
      </div>

      {/* QR Code Popup - Outside sidebar container */}
      {showQR && (
        <div 
          className="fixed top-[274px] right-[120px] md:right-[140px] z-[9999] transition-all duration-300 ease-out"
          style={{
            opacity: showQR ? 1 : 0,
            transform: showQR ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(-10px)',
          }}
        >
          <Image
            src="/images/regent-QR.svg"
            alt="QR Code"
            width={226}
            height={247}
            className="w-[226px] h-[247px] drop-shadow-lg"
          />
        </div>
      )}
    </>
  );
};

export default RightSidebar;
