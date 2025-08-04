'use client';

import { AlertCircle, Clock, MessageSquareX } from 'lucide-react';

const painPoints = [
  {
    icon: AlertCircle,
    title: "Overloaded with Admin?",
    description: "Fewer responses, more backlog. Your inbox is drowning while opportunities slip away."
  },
  {
    icon: Clock,
    title: "Missed Bookings & Leads?",
    description: "Manual scheduling costs hours. Prospects book with competitors while you're busy."
  },
  {
    icon: MessageSquareX,
    title: "Support Bottlenecks?",
    description: "Customers waiting = lost revenue. Delayed responses kill trust and sales."
  }
];

export default function PainPoints() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Sound Familiar?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            These daily frustrations are costing you time, money, and peace of mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="bg-red-900/10 border border-red-800/30 p-8 rounded-lg text-center group hover:bg-red-900/20 transition-all duration-300"
            >
              <div className="mb-6 flex justify-center">
                <point.icon className="w-16 h-16 text-red-400 group-hover:text-red-300 transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-100 transition-colors">
                {point.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}