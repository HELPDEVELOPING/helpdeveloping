'use client';

import { Package, Rocket, Handshake, Instagram, Calendar, MessageSquare } from 'lucide-react';

const paths = [
  {
    title: "Start Small",
    price: "$150 Kits",
    description: "Logos, Templates",
    icon: Package,
    cta: "Get Bundle",
    color: "from-blue-500 to-purple-600",
    features: ["Ready-to-use templates", "Professional logos", "Quick turnaround"]
  },
  {
    title: "Go Pro",
    price: "Custom Pricing",
    description: "Automation & Copy",
    icon: Rocket,
    cta: "Book Call",
    color: "from-yellow-500 to-orange-600",
    features: ["Complete automation", "Custom copywriting", "Done-for-you setup"],
    popular: true
  },
  {
    title: "Partner Up",
    price: "Equity-based Projects",
    description: "Long-term + % Deals",
    icon: Handshake,
    cta: 'DM "PARTNER"',
    color: "from-green-500 to-teal-600",
    features: ["Revenue sharing", "Long-term partnership", "Exclusive collaboration"]
  }
];

export default function ChooseYourPath() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Pick Your Starter — Then Scale With Me
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose your entry point and let's build your hustle together.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {paths.map((path, index) => (
            <div
              key={index}
              className={`relative bg-gray-900/80 border-2 ${path.popular ? 'border-yellow-400' : 'border-gray-700'} p-8 rounded-xl scale-hover transition-all duration-300 ${path.popular ? 'transform scale-105' : ''}`}
            >
              {path.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-1 text-sm font-bold rounded-full">
                    RECOMMENDED
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${path.color} flex items-center justify-center`}>
                  <path.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{path.title}</h3>
                <div className="text-xl font-bold gradient-text mb-2">{path.price}</div>
                <p className="text-gray-400">{path.description}</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {path.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 font-bold transition-all duration-300 ${
                path.popular 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black gold-glow' 
                  : 'border-2 border-white text-white hover:bg-white hover:text-black'
              }`}>
                {path.cta}
              </button>
            </div>
          ))}
        </div>
        
        {/* Limited Spots Section */}
        <div className="text-center mb-12">
          <div className="bg-yellow-500/10 border border-yellow-500/30 p-6 rounded-xl">
            <p className="text-xl font-bold text-yellow-400 mb-2">
              ⏳ Limited spots. We only take 6 full builds per month
            </p>
            <p className="text-gray-300 mb-4">
              DM 'START' to check availability.
            </p>
            <a 
              href="https://instagram.com/highfashionbsummers"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-3 font-bold rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 inline-flex items-center gap-2"
            >
              📩 DM Me Now
            </a>
          </div>
        </div>
        
        {/* Contact Options */}
        <div className="bg-gray-900/50 border border-gray-700 p-8 rounded-xl text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Ready to Start Your Hustle?</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://instagram.com/highfashionbsummers"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-400 hover:to-purple-500 transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
              DM "START" on IG
            </a>
            <div className="text-gray-400">or</div>
            <a 
              href="mailto:hello@aihustlestudio.com"
              className="flex items-center gap-3 border-2 border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300"
            >
              <MessageSquare className="w-5 h-5" />
              Email Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}