'use client';

import { Brain, Cog, Zap, Network } from 'lucide-react';

const useCases = [
  {
    title: 'Notion Automations',
    description: 'Streamline your workspace with intelligent database management and automated workflows.',
    icon: Brain,
  },
  {
    title: 'Custom GPT Agents',
    description: 'Build specialized AI agents tailored to your specific business needs and processes.',
    icon: Cog,
  },
  {
    title: 'API Integrations',
    description: 'Connect your tools seamlessly with powerful API orchestration and data synchronization.',
    icon: Network,
  },
  {
    title: 'Workflow Optimization',
    description: 'Eliminate repetitive tasks and boost productivity with intelligent automation systems.',
    icon: Zap,
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Use Cases
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover how our AI automation solutions can transform your business operations
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-8 rounded-lg scale-hover glow-effect group"
            >
              <div className="mb-6">
                <useCase.icon className="w-12 h-12 text-white group-hover:text-gray-300 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-gray-300 transition-colors">
                {useCase.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}