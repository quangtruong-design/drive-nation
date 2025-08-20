'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { User, ArrowUp } from 'lucide-react';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';

interface MailItem {
  id: string;
  title: string;
  preview: string;
  content: string;
  isRead: boolean;
}

interface LauncherMailProps {
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  onNewsClick: () => void;
  onEventsClick: () => void;
  currentScreen: string;
}

const LauncherMail: React.FC<LauncherMailProps> = ({
  onGoToLauncher,
  onGoToGameModes,
  onNewsClick,
  onEventsClick,
  currentScreen
}) => {
  const [selectedMail, setSelectedMail] = useState<MailItem | null>(null);
  const [mailState, setMailState] = useState<'empty' | 'list' | 'content'>('empty');

  // Sample mail data
  const mailItems: MailItem[] = [
    {
      id: '1',
      title: 'Drive Nation Launcher Development Update',
      preview: 'Hey! We\'re currently working on the Drive Nation launcher, and one key component we\'re focusing on is the Mail UI. This will be the central hub where players receive system notifications, event messages, rewards, and developer updates.',
      content: `Hey! We're currently working on the Drive Nation launcher, and one key component we're focusing on is the Mail UI. This will be the central hub where players receive system notifications, event messages, rewards, and developer updates. We're looking for a clean, engaging design that aligns with the visual identity of Drive Nation and offers a smooth user experience.

For Drive Nation, the launcher isn't just a tool—it's the first touchpoint of the gaming experience. The Mail system will serve as a communication bridge between players and the game world, keeping everyone informed about updates, events, and community news.

We're in the final design phase for the Drive Nation launcher, and we need to ensure that every component, including the Mail UI, reflects the high-quality standards and user-friendly approach that players expect from a modern gaming platform.`,
      isRead: false
    },
    {
      id: '2',
      title: 'Welcome to Drive Nation!',
      preview: 'Welcome to the world of Drive Nation! Get ready to experience the most immersive racing game ever created.',
      content: `Welcome to the world of Drive Nation! Get ready to experience the most immersive racing game ever created.

In Drive Nation, you'll find yourself in a world where speed, skill, and strategy come together to create the ultimate racing experience. From the neon-lit streets of Tokyo to the winding mountain roads, every race is an adventure waiting to unfold.

Your journey begins here, and we're excited to have you as part of our community. Stay tuned for more updates, events, and exclusive content that will make your Drive Nation experience truly unforgettable.`,
      isRead: false
    },
    {
      id: '3',
      title: 'System Maintenance Notice',
      preview: 'Scheduled maintenance will occur on Tuesday, March 15th, from 2:00 AM to 6:00 AM UTC.',
      content: `Scheduled maintenance will occur on Tuesday, March 15th, from 2:00 AM to 6:00 AM UTC.

During this time, the Drive Nation servers will be temporarily unavailable. We apologize for any inconvenience this may cause and appreciate your patience as we work to improve your gaming experience.

This maintenance will include:
• Server performance optimizations
• Database updates
• Security enhancements
• Bug fixes and improvements

We'll keep you updated on our progress and will notify you as soon as the servers are back online. Thank you for being part of the Drive Nation community!`,
      isRead: true
    }
  ];

  const handleMailItemClick = (mail: MailItem) => {
    setSelectedMail(mail);
    setMailState('content');
  };

  const handleBackToList = () => {
    setSelectedMail(null);
    setMailState('list');
  };

  const handleEmptyStateClick = () => {
    setMailState('list');
  };

  const handlePlayClick = () => {
    onGoToGameModes();
  };

  const handleEventClick = () => {
    onEventsClick();
  };

  const handleMailClick = () => {
    console.log('Mail clicked on Mail screen');
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked on Mail screen');
  };

  const handleUserClick = () => {
    console.log('User clicked on Mail screen');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on Mail screen');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on Mail screen');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on Mail screen');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on Mail screen');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Mail Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Left Sidebar */}
      <LeftSidebar
        activeSection="mail"
        onPlayClick={handlePlayClick}
        onNewsClick={onNewsClick}
        onEventClick={handleEventClick}
        onMailClick={handleMailClick}
        onTrailerClick={handleTrailerClick}
        onLogoClick={onGoToLauncher}
        onPlayButtonClick={onGoToGameModes}
      />

      {/* Right Sidebar */}
      <RightSidebar
        onUserClick={handleUserClick}
        onXIconClick={handleXIconClick}
        onYouTubeClick={handleYouTubeClick}
        onCustomerClick={handleCustomerClick}
        onPowerClick={handlePowerClick}
      />

      {/* Content */}
      <div className="absolute left-24 md:left-28 lg:left-28 right-24 md:right-28 lg:right-28 top-0 h-full flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar">
        {/* Account Info - Top Right */}
        <div className="flex items-center justify-end gap-2 md:gap-4 pt-8 mb-6 px-4">
          <div className="text-white text-right">
            <div className="text-sm md:text-lg font-black tracking-wide">ACCOUNT WITH THE USERNAME</div>
            <div className="text-xs font-medium opacity-80">TIME PLAY TODAY</div>
          </div>
          <div className="w-[35px] h-[35px] md:w-[45px] md:h-[45px] bg-black rounded-full flex items-center justify-center border border-white/20">
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
        </div>

        <div className="px-4 mb-6">
          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wider text-shadow-lg">
            MAIL
          </h1>
        </div>

        {/* Mail Content Box */}
        <div className="flex-1 px-4 pb-8">
          <div className="bg-white rounded-[20px] border-2 border-[#FFCE00] p-8 min-h-[500px]">
            {mailState === 'empty' && (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div className="text-gray-400 text-6xl font-black mb-4">EMPTY</div>
                <div className="text-gray-400 text-2xl mb-8">📧</div>
                <button
                  onClick={handleEmptyStateClick}
                  className="px-6 py-3 bg-[#FFCE00] text-black font-bold rounded-lg hover:bg-[#FFD700] transition-all"
                >
                  Load Sample Mails
                </button>
              </div>
            )}

            {mailState === 'list' && (
              <div className="space-y-4">
                {mailItems.map((mail) => (
                  <div
                    key={mail.id}
                    onClick={() => handleMailItemClick(mail)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50 ${
                      mail.isRead ? 'border-gray-200 bg-gray-50' : 'border-[#FFCE00] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className={`font-bold text-lg mb-2 ${mail.isRead ? 'text-gray-600' : 'text-black'}`}>
                          {mail.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {mail.preview}
                        </p>
                      </div>
                      {!mail.isRead && (
                        <div className="w-3 h-3 bg-[#FFCE00] rounded-full ml-4"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {mailState === 'content' && selectedMail && (
              <div className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-black">{selectedMail.title}</h2>
                  <button
                    onClick={handleBackToList}
                    className="flex items-center gap-2 text-gray-600 hover:text-black transition-all"
                  >
                    <ArrowUp className="w-5 h-5 rotate-90" />
                    Back to List
                  </button>
                </div>
                <div className="prose prose-lg max-w-none">
                  <p className="text-black leading-relaxed whitespace-pre-line">
                    {selectedMail.content}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LauncherMail;
