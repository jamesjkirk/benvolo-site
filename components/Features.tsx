
import React from 'react';

const features = [
  {
    title: "AI-Powered Grant Matching",
    description: "Stop wasting hours on dead-end searches. Benvolo's AI analyzes your objectives to find grants you're actually likely to win, complete with a relevance score and reasoning.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: "AI Application Drafting",
    description: "Beat writer's block forever. Go from a blank page to a polished draft in minutes. Benvolo helps you answer tough grant questions with persuasive, AI-generated text.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: "Compliance Guardrails",
    description: "Write with confidence. Our unique 'Compliance Packs' automatically flag sensitive terms in federal grants and suggest safer alternatives, protecting your applications from scrutiny.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04a11.362 11.362 0 00-1.17 4.908c0 5.766 3.67 10.662 8.788 12.356a11.955 11.955 0 008.788-12.356c0-1.73-.385-3.364-1.071-4.834z" />
      </svg>
    ),
    isHighlighted: true
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-secondary-blue tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Everything you need to secure funding</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`relative p-8 rounded-2xl transition-all duration-300 ${
                feature.isHighlighted 
                  ? 'bg-primary-blue text-white shadow-xl shadow-blue-900/20 -translate-y-2' 
                  : 'bg-gray-50 text-gray-900 hover:shadow-lg'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                feature.isHighlighted ? 'bg-white/20' : 'bg-primary-blue/10 text-primary-blue'
              }`}>
                {feature.icon}
              </div>
              <h3 className={`text-xl font-bold mb-4 ${feature.isHighlighted ? 'text-white' : 'text-primary-blue'}`}>
                {feature.title}
              </h3>
              <p className={feature.isHighlighted ? 'text-blue-50' : 'text-gray-600'}>
                {feature.description}
              </p>
              {feature.isHighlighted && (
                <div className="mt-6 inline-flex items-center text-sm font-bold text-accent-teal uppercase tracking-widest">
                  Key Differentiator
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
