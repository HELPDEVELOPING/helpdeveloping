'use client';

import { Building, Shield, Zap, Globe } from 'lucide-react';

const partners = [
  { name: 'Enterprise', icon: Building },
  { name: 'Security', icon: Shield },
  { name: 'Performance', icon: Zap },
  { name: 'Global', icon: Globe },
];

export default function ProofStrip() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm uppercase tracking-wide font-semibold">
            Trusted by Forward-Thinking Companies
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 glow-effect hover:scale-105 transition-all duration-300"
            >
              <partner.icon className="w-12 h-12 text-gray-500 mb-3" />
              <span className="text-gray-400 font-medium">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}