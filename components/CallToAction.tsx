'use client';

import { ArrowRight, Mail, Linkedin, MessageSquare } from 'lucide-react';

export default function CallToAction() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
          Ready to automate your workflow?
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Let's discuss how custom AI agents can transform your business operations and drive growth.
        </p>
        
        <div className="mb-12">
          <button className="bg-white text-black px-8 py-4 text-lg font-semibold glow-effect hover:bg-gray-100 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
            Schedule a Free Call
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-gray-400">
            <Mail className="w-5 h-5" />
            <span>hello@helpdeveloping.com</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors glow-effect">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors glow-effect">
              <MessageSquare className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors glow-effect">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}