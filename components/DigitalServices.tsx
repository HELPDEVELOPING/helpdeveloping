'use client';

import { Wrench, Star, Zap, Crown } from 'lucide-react';

const bundles = [
  {
    name: "Starter Kit",
    price: "$150",
    icon: Star,
    items: ["10 Templates", "Logo Ideas", "Prompt Pack"],
    color: "from-teal-400 to-cyan-500",
    popular: false
  },
  {
    name: "Launch Kit",
    price: "$150", 
    icon: Zap,
    items: ["Logo Design", "Brand Bio", "Social Media Setup"],
    color: "from-pink-300 to-rose-400",
    popular: false
  },
  {
    name: "Digital Boss Bundle",
    price: "$300",
    icon: Crown,
    items: ["eBook Creation", "Caption Kit", "1-Page Site", "Reel Scripts"],
    color: "from-coral-400 to-orange-400",
    popular: true
  }
];

export default function DigitalServices() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Wrench className="w-8 h-8 text-yellow-400" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Done-For-You Hustle Tools
            </h2>
          </div>
          <p className="text-xl text-gray-400 mb-4">
            <span className="text-green-400 font-semibold">(Start Here)</span>
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Templates, logos, eBooks, social kits, Notion dashboards — all designed and ready to sell or use for your brand.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {bundles.map((bundle, index) => (
            <div
              key={index}
              className={`relative bg-gray-900/80 border-2 ${bundle.popular ? 'border-yellow-400' : 'border-gray-700'} p-8 rounded-xl scale-hover transition-all duration-300 ${bundle.popular ? 'transform scale-105' : ''}`}
            >
              {bundle.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-1 text-sm font-bold rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${bundle.color} flex items-center justify-center`}>
                  <bundle.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{bundle.name}</h3>
                <div className="text-4xl font-black gradient-text mb-4">{bundle.price}</div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {bundle.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 font-bold transition-all duration-300 ${
                bundle.popular 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black gold-glow' 
                  : 'border-2 border-white text-white hover:bg-white hover:text-black'
              }`}>
                Get This Bundle
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-xl text-gray-300 mb-4">
            Want it all done for you and automated?
          </p>
          <p className="text-2xl font-bold text-yellow-400 animate-bounce">
            Scroll down 👇
          </p>
        </div>
      </div>
    </section>
  );
}