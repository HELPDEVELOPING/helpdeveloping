'use client';

import { MessageSquare, Database, Calendar, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: "AI Customer Support",
    benefit: "Cut response times by 70%, boost satisfaction",
    description: "Intelligent chatbots that understand context, handle complex queries, and escalate when needed. Your customers get instant help, you get more time to grow.",
    metrics: ["90% of queries resolved automatically", "24/7 availability", "Multilingual support"]
  },
  {
    icon: Database,
    title: "CRM Optimization",
    benefit: "Automate lead capture, follow-ups, data sync",
    description: "Smart workflows that capture every lead, nurture prospects automatically, and keep your data clean. Never lose a potential customer again.",
    metrics: ["3x faster lead qualification", "Zero manual data entry", "Automated follow-up sequences"]
  },
  {
    icon: Calendar,
    title: "Appointment Setup",
    benefit: "Clients book instantly—no chasing needed",
    description: "Seamless scheduling that works with your calendar, sends reminders, and handles rescheduling. Your prospects book when they're ready, not when you're available.",
    metrics: ["50% more bookings", "Zero scheduling conflicts", "Automatic reminders & confirmations"]
  }
];

export default function ServiceFeatures() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Solutions
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Proven automation systems that deliver measurable results for your business.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 p-8 rounded-lg hover:bg-gray-900/70 transition-all duration-300 group scale-hover"
            >
              <div className="mb-6">
                <service.icon className="w-12 h-12 text-white group-hover:text-blue-400 transition-colors mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-100 transition-colors">
                  {service.title}
                </h3>
                <p className="text-blue-400 font-semibold text-lg mb-4">
                  {service.benefit}
                </p>
              </div>
              
              <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
              
              <div className="space-y-2 mb-6">
                {service.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      {metric}
                    </span>
                  </div>
                ))}
              </div>
              
              <button className="text-white font-semibold hover:text-blue-400 transition-colors inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}