'use client';

import { Settings, Bot, Zap, Calendar, MessageSquare, BarChart3 } from 'lucide-react';

const automations = [
  { icon: Bot, title: "DM Bot Setup", description: "Auto-respond to Instagram DMs and qualify leads" },
  { icon: Zap, title: "Lead Capture Automation", description: "Capture and organize leads from all channels" },
  { icon: MessageSquare, title: "Successful Prompt Packs", description: "AI prompts that actually work for your business" },
  { icon: BarChart3, title: "Full Company Online Automations", description: "End-to-end business process automation" },
  { icon: Calendar, title: "Content Scheduler Workflows", description: "Automated content planning and posting" }
];

export default function AIAutomation() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Settings className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Automate Your Hustle
            </h2>
          </div>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Let bots, prompts, and smart systems handle your content, client booking, and DMs — 
            so you can focus on <span className="neon-text font-semibold">money moves</span>.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {automations.map((automation, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-700 p-6 rounded-lg hover:border-cyan-400 transition-all duration-300 group scale-hover"
            >
              <div className="mb-4">
                <automation.icon className="w-10 h-10 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-100 transition-colors">
                {automation.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {automation.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Mockup Visual */}
        <div className="bg-gray-900/30 border border-gray-700 p-8 rounded-xl mb-12">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">See It In Action</h3>
            <p className="text-gray-400">Automation flow mockup</p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="bg-green-500/20 border border-green-500 p-4 rounded-lg text-center">
              <MessageSquare className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-green-400 font-semibold">Lead Comes In</p>
            </div>
            <div className="text-gray-400 text-2xl">→</div>
            <div className="bg-blue-500/20 border border-blue-500 p-4 rounded-lg text-center">
              <Bot className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-blue-400 font-semibold">Bot Qualifies</p>
            </div>
            <div className="text-gray-400 text-2xl">→</div>
            <div className="bg-yellow-500/20 border border-yellow-500 p-4 rounded-lg text-center">
              <Calendar className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <p className="text-yellow-400 font-semibold">Books Meeting</p>
            </div>
          </div>
        </div>
        
        {/* Custom Pricing Section */}
        <div className="text-center mb-8">
          <p className="text-xl text-white mb-4">
            Ready to automate your hustle the smart way?
          </p>
          <p className="text-lg text-gray-300 mb-6">
            Custom builds and pricing based on your goals — DM me 'BUILD' to get your starter quote.
          </p>
        </div>
        
        <div className="text-center">
          <button className="bg-gradient-to-r from-teal-400 to-cyan-500 text-black px-10 py-5 text-xl font-bold teal-glow hover:from-teal-300 hover:to-cyan-400 transition-all duration-300">
            📩 Book Automation Setup
          </button>
        </div>
      </div>
    </section>
  );
}