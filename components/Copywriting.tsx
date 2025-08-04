'use client';

import { PenTool, FileText, Megaphone, Mail, Users } from 'lucide-react';

const packages = [
  { icon: FileText, title: "Caption Pack", description: "30+ hooks that stop the scroll" },
  { icon: Megaphone, title: "Sales Page Copy", description: "Words that convert visitors to buyers" },
  { icon: PenTool, title: "Full Offer Creation", description: "Complete offer positioning & messaging" },
  { icon: Mail, title: "Email/DM Script Funnels", description: "Automated sequences that sell" },
  { icon: Users, title: "Brand Voice Coaching", description: "Find your unique voice that sells" }
];

export default function Copywriting() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <PenTool className="w-8 h-8 text-orange-400" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Get Words That Sell
            </h2>
          </div>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Sales pages, IG captions, VSL scripts, brand voice — everything written to turn 
            <span className="text-orange-400 font-semibold"> followers into clients or sales</span>.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-700 p-6 rounded-lg hover:border-orange-400 transition-all duration-300 group scale-hover"
            >
              <div className="mb-4">
                <pkg.icon className="w-10 h-10 text-orange-400 group-hover:text-orange-300 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-100 transition-colors">
                {pkg.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {pkg.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Quote Section */}
        <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 p-8 rounded-xl text-center mb-12">
          <blockquote className="text-2xl sm:text-3xl font-bold text-white mb-6 italic">
            "If you can't explain it clearly, you can't sell it. Let me write it right."
          </blockquote>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto"></div>
        </div>
        
        {/* Custom Pricing Section */}
        <div className="text-center mb-8">
          <p className="text-xl text-white mb-4">
            Ready to get words that actually convert?
          </p>
          <p className="text-lg text-gray-300 mb-6">
            Custom builds and pricing based on your goals — DM me 'BUILD' to get your starter quote.
          </p>
        </div>
        
        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-10 py-5 text-xl font-bold hover:from-purple-400 hover:to-indigo-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
            📩 Book Copy Package
          </button>
        </div>
      </div>
    </section>
  );
}