'use client';

import { TrendingUp, Clock, Users, Target } from 'lucide-react';

const metrics = [
  {
    icon: TrendingUp,
    number: "50%",
    label: "Faster Response Rates",
    description: "Average improvement in customer response time across all clients"
  },
  {
    icon: Target,
    number: "3x",
    label: "More Booked Meetings",
    description: "Weekly meeting bookings increase after automation implementation"
  },
  {
    icon: Clock,
    number: "20hrs",
    label: "Saved Per Week",
    description: "Average time savings on administrative tasks and follow-ups"
  },
  {
    icon: Users,
    number: "90%",
    label: "Customer Satisfaction",
    description: "Client satisfaction rate with our automated support systems"
  }
];

const caseStudies = [
  {
    company: "E-commerce Startup",
    challenge: "Manual customer support overwhelming small team",
    result: "Automated 85% of inquiries, reduced response time from 6 hours to 2 minutes",
    impact: "Team focused on growth instead of support tickets"
  },
  {
    company: "Consulting Agency",
    challenge: "Lost leads due to slow follow-up and scheduling conflicts",
    result: "Automated lead nurturing and calendar management",
    impact: "300% increase in qualified meetings booked"
  },
  {
    company: "SaaS Company",
    challenge: "CRM data chaos and missed opportunities",
    result: "Intelligent data sync and automated workflows",
    impact: "Zero data entry errors, 40% faster sales cycle"
  }
];

export default function ResultsMetrics() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/10 to-purple-900/10">
      <div className="max-w-7xl mx-auto">
        {/* Metrics Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Proven Results
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real numbers from real implementations. See the impact our automation delivers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="text-center bg-gray-900/50 border border-gray-800 p-8 rounded-lg hover:bg-gray-900/70 transition-all duration-300 group"
            >
              <div className="mb-4 flex justify-center">
                <metric.icon className="w-12 h-12 text-blue-400 group-hover:text-blue-300 transition-colors" />
              </div>
              <div className="text-4xl lg:text-5xl font-black text-white mb-2 group-hover:text-blue-100 transition-colors">
                {metric.number}
              </div>
              <div className="text-xl font-semibold text-gray-300 mb-3 group-hover:text-white transition-colors">
                {metric.label}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Mini Case Studies */}
        <div className="space-y-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
            Success Stories
          </h3>
          
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gray-900/30 border border-gray-700 p-6 rounded-lg hover:bg-gray-900/50 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{study.company}</h4>
                  <p className="text-gray-400 text-sm">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-blue-400 font-semibold mb-1">Solution:</p>
                  <p className="text-gray-300 text-sm">{study.result}</p>
                </div>
                <div>
                  <p className="text-green-400 font-semibold mb-1">Impact:</p>
                  <p className="text-gray-300 text-sm">{study.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}