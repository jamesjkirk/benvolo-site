
import React from 'react';

const steps = [
  {
    num: "01",
    title: "Create Your Profile",
    description: "Tell Benvolo about your organization's goals and projects. Our AI builds a deep understanding of your funding needs."
  },
  {
    num: "02",
    title: "Discover & Save",
    description: "Get a personalized feed of top grant matches. Save the best ones to your pipeline and let AI prioritize based on win probability."
  },
  {
    num: "03",
    title: "Draft & Submit",
    description: "Use the AI Assistant to generate drafts, refine the text, and manage your applications from start to finish on our tracking board."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Built for speed, designed for precision</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Get from organization goals to submitted application faster than ever before.</p>
        </div>
        
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left group">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-gray-100 flex items-center justify-center text-2xl font-black text-primary-blue mb-6 group-hover:border-accent-teal transition-colors shadow-sm">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
