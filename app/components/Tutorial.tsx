'use client';

import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';

interface TutorialProps {
  onComplete: () => void;
  onSkip: () => void;
  currentStep: number;
  onNext: () => void;
  onPrevious: () => void;
}

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  targetElement: string; // CSS selector or identifier for the highlighted element
  instruction: string;
}

const tutorialSteps: TutorialStep[] = [
  {
    id: 1,
    title: "Let's Get Started!",
    description: "Welcome to Drive Nation! Let's take a quick tour of the game area.",
    targetElement: "lets-drive-card",
    instruction: "PLAY"
  },
  {
    id: 2,
    title: "Your Garage",
    description: "Access your collection of vehicles and customize them.",
    targetElement: "garage-card",
    instruction: "YOUR CARS"
  },
  {
    id: 3,
    title: "Gift System",
    description: "Send and receive gifts with other players.",
    targetElement: "gift-drop-card",
    instruction: "REDEEM CODE"
  },
  {
    id: 4,
    title: "Latest News",
    description: "Stay updated with game news and announcements.",
    targetElement: "news-card",
    instruction: "EVENTS"
  },
  {
    id: 5,
    title: "Achievements",
    description: "Track your progress and unlock achievements.",
    targetElement: "achievement-card",
    instruction: "YOUR SCORES"
  },
  {
    id: 6,
    title: "Help & Support",
    description: "Get help and find answers to common questions.",
    targetElement: "faq-card",
    instruction: "CONTACT SUPPORT"
  },
  {
    id: 7,
    title: "Settings & Time",
    description: "Access settings and check the current time.",
    targetElement: "settings-time-cards",
    instruction: "SETTINGS & TIME"
  }
];

const Tutorial: React.FC<TutorialProps> = ({
  onComplete,
  onSkip,
  currentStep,
  onNext,
  onPrevious
}) => {
  const currentTutorialStep = tutorialSteps[currentStep - 1];

  const getHighlightPosition = () => {
    switch (currentTutorialStep.targetElement) {
      case "lets-drive-card":
        // Center of screen, middle column, first row
        return {
          top: "33%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "300px"
        };
      case "garage-card":
        // Left column, first row
        return {
          top: "33%",
          left: "20.25%",
          transform: "translate(-50%, -50%)",
          width: "280px",
          height: "300px"
        };
      case "gift-drop-card":
        // Right column, first row
        return {
          top: "33%",
          left: "79.75%",
          transform: "translate(-50%, -50%)",
          width: "280px",
          height: "300px"
        };
      case "news-card":
        // Middle column, second row, left side
        return {
          top: "77%",
          left: "43.45%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          height: "280px"
        };
      case "achievement-card":
        // Middle column, second row, right side
        return {
          top: "73.5%",
          left: "63.5%",
          transform: "translate(-50%, -50%)",
          width: "190px",
          height: "230px"
        };
      case "faq-card":
        // Left column, second row, right-aligned
        return {
          top: "73.5%",
          left: "23.3%",
          transform: "translate(-50%, -50%)",
          width: "190px",
          height: "230px"
        };
      case "settings-time-cards":
        // Right column, second row, stacked
        return {
          top: "69.5%",
          left: "76.65%",
          transform: "translate(-50%, -50%)",
          width: "190px",
          height: "170px"
        };
      default:
        return {};
    }
  };

  const getArrowPosition = () => {
    switch (currentTutorialStep.targetElement) {
      case "lets-drive-card":
        return {
          top: "40%",
          left: "35%",
          transform: "rotate(0deg)"
        };
      case "garage-card":
        return {
          top: "40%",
          left: "5%",
          transform: "rotate(0deg)"
        };
      case "gift-drop-card":
        return {
          top: "40%",
          left: "65%",
          transform: "rotate(0deg)"
        };
      case "news-card":
        return {
          top: "65%",
          left: "25%",
          transform: "rotate(0deg)"
        };
      case "achievement-card":
        return {
          top: "45%",
          left: "45%",
          transform: "rotate(40deg)"
        };
      case "faq-card":
        return {
          top: "65%",
          left: "10%",
          transform: "rotate(0deg)"
        };
      case "settings-time-cards":
        return {
          top: "45%",
          left: "59%",
          transform: "rotate(30deg)"
        };
      default:
        return {};
    }
  };

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {/* Blurred Background Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] pointer-events-none"></div>
      
      {/* Clear Focus Area - Cut out the current step */}
      <div 
        className="absolute bg-transparent pointer-events-none"
        style={{
          ...getHighlightPosition(),
          boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.6)',
          zIndex: 45
        }}
      ></div>
      
      {/* Tutorial Content */}
      <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
        
        {/* Highlight Box Border */}
        <div 
          className="absolute border-2 border-white rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.8)] z-50"
          style={getHighlightPosition()}
        ></div>

        {/* Instruction Box with Arrow */}
        <div 
          className="absolute bg-white rounded-lg shadow-lg border-2 border-white p-4 min-w-[140px] z-50"
          style={getArrowPosition()}
        >
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-black">{currentTutorialStep.instruction}</span>
            <ChevronRight className="w-5 h-5 text-black" />
          </div>
        </div>

        {/* Tutorial Info Panel */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-md rounded-lg p-6 border border-white/20 max-w-md z-50 pointer-events-auto">
          <div className="text-center">
            <h3 className="text-white font-bold text-xl mb-2">{currentTutorialStep.title}</h3>
            <p className="text-white/80 text-sm mb-4">{currentTutorialStep.description}</p>
            
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2 mb-4">
              {tutorialSteps.map((step, index) => (
                <div
                  key={step.id}
                  className={`w-2 h-2 rounded-full ${
                    index + 1 === currentStep ? 'bg-yellow-400' : 'bg-white/30'
                  }`}
                ></div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={onPrevious}
                disabled={currentStep === 1}
                className="px-4 py-2 bg-white/20 text-white rounded hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Previous
              </button>
              
              <button
                onClick={onNext}
                className="px-4 py-2 bg-yellow-400 text-black font-bold rounded hover:bg-yellow-300 transition-all"
              >
                {currentStep === tutorialSteps.length ? 'Complete' : 'Next'}
              </button>
              
              <button
                onClick={onSkip}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-all"
              >
                Skip
              </button>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onSkip}
          className="absolute top-8 right-8 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-black/70 transition-all z-50 pointer-events-auto"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};

export default Tutorial;
