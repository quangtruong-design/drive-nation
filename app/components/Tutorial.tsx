'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface TutorialProps {
  onComplete: () => void;
  onSkip: () => void;
}

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  image?: string;
  highlightElement?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
}

const Tutorial: React.FC<TutorialProps> = ({ onComplete, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const tutorialSteps: TutorialStep[] = [
    {
      id: 1,
      title: "Welcome to Drive Nation",
      description: "Get ready for an incredible driving experience. Let's take a quick tour to help you get started.",
      image: "/images/letsdrive.svg",
      position: "center"
    },
    {
      id: 2,
      title: "Game Modes",
      description: "Choose from different game modes: Street Racing, Drift & Drag Racing, and Tokyo Team Rush.",
      image: "/images/garage.svg",
      position: "center"
    },
    {
      id: 3,
      title: "Navigation",
      description: "Use the left sidebar to navigate between different sections: News, Events, Mail, and Trailer.",
      position: "bottom-left"
    },
    {
      id: 4,
      title: "Social Features",
      description: "Connect with other players through our social features in the right sidebar.",
      position: "bottom-right"
    },
    {
      id: 5,
      title: "Account Management",
      description: "Manage your account settings and view your gaming statistics.",
      position: "top-right"
    },
    {
      id: 6,
      title: "Game Controls",
      description: "Learn the basic controls for an optimal gaming experience.",
      image: "/images/Play-buuton.svg",
      position: "center"
    },
    {
      id: 7,
      title: "Ready to Drive!",
      description: "You're all set! Click 'Start Game' to begin your driving adventure.",
      image: "/images/shibuya-new.svg",
      position: "center"
    }
  ];

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onSkip();
  };

  const currentTutorialStep = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm">
      {/* Tutorial Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative max-w-2xl mx-4">
          {/* Tutorial Card */}
          <div className="bg-black/90 backdrop-blur-md border border-white/20 rounded-[30px] p-8 text-center">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex space-x-2">
                {tutorialSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentStep
                        ? 'bg-white'
                        : index < currentStep
                        ? 'bg-white/50'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Tutorial Content */}
            <div className="mb-8">
              <h2 className="text-white font-black text-3xl md:text-4xl mb-4 tracking-wider">
                {currentTutorialStep.title}
              </h2>
              
              {/* Tutorial Image */}
              {currentTutorialStep.image && (
                <div className="mb-6 flex justify-center">
                  <div className="w-64 h-40 bg-white/10 border border-white/20 rounded-[20px] flex items-center justify-center">
                    <Image
                      src={currentTutorialStep.image}
                      alt={currentTutorialStep.title}
                      width={200}
                      height={120}
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                </div>
              )}
              
              <p className="text-white/80 text-lg leading-relaxed">
                {currentTutorialStep.description}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>

              <div className="flex gap-4">
                <button
                  onClick={handleSkip}
                  className="px-6 py-3 bg-white/10 border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200"
                >
                  Skip Tutorial
                </button>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-white rounded-[20px] text-black font-bold hover:bg-white/90 transition-all duration-200"
                >
                  {currentStep === tutorialSteps.length - 1 ? 'Get Started' : 'Next'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={handleSkip}
        className="absolute top-8 right-8 w-12 h-12 bg-black/50 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-black/70 transition-all duration-200"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Step Counter */}
      <div className="absolute bottom-8 left-8 bg-black/50 backdrop-blur-md border border-white/20 rounded-[20px] px-4 py-2">
        <span className="text-white font-bold">
          Step {currentStep + 1} of {tutorialSteps.length}
        </span>
      </div>
    </div>
  );
};

export default Tutorial;
