'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "HelpDeveloping.com slashed our scheduling time in half and freed our team to focus on earning. We went from 20 hours/week on admin to just 4 hours.",
    name: "Alex Morgan",
    title: "Founder",
    company: "StartupX",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    benefit: "Scheduling Efficiency"
  },
  {
    quote: "Our customer response time went from 4 hours to 4 minutes. Customer satisfaction scores jumped 40% and we're closing more deals than ever.",
    name: "Sarah Chen",
    title: "CEO",
    company: "TechFlow",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    benefit: "Customer Support"
  },
  {
    quote: "The CRM automation captured leads we didn't even know we were losing. Our conversion rate tripled and follow-ups happen automatically.",
    name: "Marcus Johnson",
    title: "Sales Director",
    company: "GrowthCorp",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    benefit: "Lead Generation"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900/20 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Real Results from Real Clients
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See how businesses like yours transformed their operations with our AI automation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 p-8 rounded-lg hover:bg-gray-900/70 transition-all duration-300 group"
            >
              <div className="mb-6">
                <Quote className="w-8 h-8 text-blue-400 mb-4" />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">
                    {testimonial.title} @ {testimonial.company}
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-700">
                <span className="text-blue-400 text-sm font-semibold">
                  ✓ {testimonial.benefit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}