'use client';

import { Calendar, Shield, Clock, CheckCircle } from 'lucide-react';

const benefits = [
  "Save 20+ hours per week on admin tasks",
  "Scale support without hiring",
  "Never miss a lead or booking again"
];

const guarantees = [
  { icon: Shield, text: "No Credit Card Needed" },
  { icon: Clock, text: "Free Initial Consultation" },
  { icon: CheckCircle, text: "Cancel Anytime" }
];

export default function FinalCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
          Ready to Automate Your Business?
        </h2>
        
        <div className="mb-12">
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of entrepreneurs who've transformed their workflows with intelligent automation.
          </p>
          
          <div className="space-y-3 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center justify-center gap-3 text-gray-300">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-12">
          <button className="bg-white text-black px-12 py-6 text-xl font-bold glow-effect hover:bg-gray-100 transition-all duration-300 hover:scale-105 inline-flex items-center gap-3 mb-8">
            <Calendar className="w-6 h-6" />
            Book Your Free Call
          </button>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-400">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-2">
                <guarantee.icon className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium">{guarantee.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-sm mb-4">
            Limited availability: Only 5 consultation slots remaining this month
          </p>
          <p className="text-gray-400 text-lg">
            Don't let manual processes hold back your growth. Let's automate your success.
          </p>
        </div>
      </div>
    </section>
  );
}