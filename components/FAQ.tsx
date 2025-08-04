'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "How much does AI automation cost?",
    answer: "Our pricing is project-based and depends on your specific needs. Most clients see ROI within 30-60 days. We offer flexible payment plans and always start with a free consultation to understand your requirements and provide accurate pricing."
  },
  {
    question: "How long does implementation take?",
    answer: "Most automation projects are completed within 2-4 weeks. Simple chatbots and scheduling systems can be live in 1 week, while complex CRM integrations may take 3-4 weeks. We provide weekly progress updates and ensure minimal disruption to your current operations."
  },
  {
    question: "Do you offer guarantees or support?",
    answer: "Yes! We provide 30-day money-back guarantee and 6 months of free support and adjustments. Our team monitors your automations and provides ongoing optimization to ensure peak performance."
  },
  {
    question: "Is my data secure and private?",
    answer: "Absolutely. We follow enterprise-grade security protocols, use encrypted connections, and never store sensitive customer data. All automations are built with privacy-first principles and comply with GDPR and other data protection regulations."
  },
  {
    question: "What if I need changes after implementation?",
    answer: "We include 6 months of free adjustments and optimization. After that, we offer affordable maintenance plans. Most clients find the initial setup meets their needs perfectly, but we're always here to help you scale and adapt."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get answers to common questions about our AI automation services.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden hover:bg-gray-900/70 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}