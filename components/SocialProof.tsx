'use client';

import { Star, Users, Building2, Zap, Target } from 'lucide-react';

const testimonials = [
  { icon: Star, text: "Cut our admin time by 80%" },
  { icon: Users, text: "3x more qualified leads" },
  { icon: Building2, text: "Scaled without hiring" },
  { icon: Zap, text: "Instant customer responses" },
  { icon: Target, text: "Never miss a booking again" },
];

export default function SocialProof() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-lg font-medium mb-8">
            Trusted by busy founders & solopreneurs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 bg-gray-900/30 rounded-lg border border-gray-800 glow-effect hover:scale-105 transition-all duration-300"
            >
              <item.icon className="w-8 h-8 text-white mb-3" />
              <span className="text-gray-300 font-medium text-center text-sm">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}