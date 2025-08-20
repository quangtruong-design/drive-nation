'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface NewsCardProps {
  onClick?: () => void;
  className?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ onClick, className = '' }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [
    '/images/shibuya-new.svg',
    '/images/banner.svg',
    '/images/banner.png'
  ];

  // Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div 
      className={`relative w-[400px] h-[280px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-white rounded-[10px] overflow-hidden transition-all duration-300 hover:bg-gray-50">
        
        {/* Image Slider Container */}
        <div className="relative w-[400px] h-[291px] mx-auto">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={images[currentImageIndex]}
              alt="News Image"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200"
          >
            ‹
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-200"
          >
            ›
          </button>

          {/* Dark Overlay at Bottom */}
          <div className="absolute left-0 right-0 bottom-0 h-[90px] bg-black/70"></div>

          {/* SHIBUYA NEW Text */}
          <div className="absolute bottom-0 left-0 right-0 h-[90px] flex items-center justify-center">
            <h2 className="font-black text-[24px] leading-[32px] text-white tracking-wider">
              SHIBUYA NEW
            </h2>
          </div>
        </div>
        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex ? 'bg-[#FFCE00]' : 'bg-[#d9d9d9]'
                }`}
              />
            ))}
          </div>
      </div>
    </div>
  );
};

export default NewsCard;
