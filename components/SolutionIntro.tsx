'use client';

import { CheckCircle, ArrowRight } from 'lucide-react';

const solutions = [
  {
    problem: "Overloaded with Admin",
    solution: "Instant reply bots & follow-ups that handle 90% of customer inquiries automatically"
  },
  {
    problem: "Missed Bookings & Leads",
    solution: "Seamless CRM + scheduling integration that captures and converts leads 24/7"
  },
  {
    problem: "Support Bottlenecks",
    solution: "24/7 support pipelines & appointment setting that never sleeps or takes breaks"
  }
];

export default function SolutionIntro() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-900/10 to-blue-900/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
            Here's How We Fix It
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform your biggest pain points into your competitive advantages with intelligent automation.
          </p>
        </div>
        
        <div className="space-y-8">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-700 p-8 rounded-lg flex flex-col md:flex-row items-center gap-6 hover:bg-gray-900/70 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 md:w-1/3">
                <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0" />
                <h3 className="text-xl font-bold text-white group-hover:text-green-100 transition-colors">
                  {item.problem}
                </h3>
              </div>
              
              <ArrowRight className="w-6 h-6 text-gray-400 hidden md:block" />
              
              <div className="md:w-2/3">
                <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}