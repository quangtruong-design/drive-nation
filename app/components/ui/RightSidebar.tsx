'use client';

import React from 'react';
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
  return (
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
          className="w-[32px] h-[32px] md:w-[39px] md:h-[39px] flex items-center justify-center hover:bg-green-400 transition-colors rounded"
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
          className="w-[38px] h-[27px] md:w-[45px] md:h-[32px] flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <Image
            src="/images/youtube.svg"
            alt="YouTube"
            width={45}
            height={32}
            className="w-full h-full"
          />
        </button>
      </div>

      {/* Customer Icon */}
      <div className="absolute top-[455px] left-[22px] md:left-[31px]">
        <button 
          onClick={onCustomerClick}
          className="w-[30px] h-[32px] md:w-[36px] md:h-[38px] flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <Image
            src="/images/customer.svg"
            alt="Customer Support"
            width={36}
            height={38}
            className="w-full h-full"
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
  );
};

export default RightSidebar;
