'use client';

import { useEffect, useState } from 'react';
import { Rocket, Instagram } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Main Headline */}
        <div className={`mb-8 ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.2s' }}>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-tight">
            Launch Your Hustle in{' '}
            <span className="gradient-text">7 Days</span>
          </h1>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            AI-Powered, Brand-Ready, and Built to Sell
          </div>
        </div>
        
        {/* Sub-headline */}
        <div className={`mb-12 ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.4s' }}>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto font-light leading-relaxed">
            Done-for-you digital services, automations, and sales content for creators, hustlers, 
            and entrepreneurs who want to <span className="text-yellow-400 font-semibold">grow fast and look pro</span>.
          </p>
        </div>
        
        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row gap-6 justify-center ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.6s' }}>
          <button className="bg-gradient-to-r from-teal-400 to-coral-500 text-black px-10 py-5 text-xl font-bold teal-glow hover:from-teal-300 hover:to-coral-400 transition-all duration-300 inline-flex items-center gap-3">
            <Rocket className="w-6 h-6" />
            Get Your Bundle
          </button>
          <a 
            href="https://instagram.com/highfashionbsummers"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-pink-300 text-pink-300 px-10 py-5 text-xl font-bold peach-glow hover:bg-pink-300 hover:text-black transition-all duration-300 inline-flex items-center gap-3"
          >
            <Instagram className="w-6 h-6" />
            DM Me "LAUNCH"
          </a>
        </div>
      </div>
    </section>
  );
}