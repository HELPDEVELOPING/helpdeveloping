import { Instagram, Mail, MessageSquare, Shield, FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">The AI Hustle Studio</h3>
            <p className="text-gray-400 mb-4">
              Launch your hustle in 7 days with AI-powered digital services, 
              automation, and copy that converts.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://instagram.com/highfashionbsummers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="mailto:hello@aihustlestudio.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a 
                href="#"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <MessageSquare className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">Digital Services</a></li>
              <li><a href="#automation" className="hover:text-white transition-colors">AI Automation</a></li>
              <li><a href="#copywriting" className="hover:text-white transition-colors">Copywriting</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Get Started</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <div className="bg-gray-900/50 border border-gray-700 p-6 rounded-xl mb-8">
            <h4 className="text-xl font-bold text-white mb-4">Want the full brand build?</h4>
            <p className="text-gray-300 mb-2">Custom pricing based on your goals.</p>
            <p className="text-yellow-400 font-semibold mb-4">Only 6 build spots available per month.</p>
            <p className="text-gray-400">DM 'BUILD' or 'START' to lock yours in.</p>
          </div>
          
          <p className="text-gray-400">
            &copy; 2024 The AI Hustle Studio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            💬 DM "START" on IG @highfashionbsummers to begin your hustle journey
          </p>
        </div>
      </div>
    </footer>
  );
}