import React from 'react';
import WaitlistForm from './WaitlistForm.tsx';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-teal/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 right-[-10%] w-[50%] h-[50%] bg-secondary-blue/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium leading-5 text-primary-blue bg-blue-50 mb-6 ring-1 ring-inset ring-blue-700/10">
          Launching Private Beta Soon
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
          <span className="block">The Future of Grant</span>
          <span className="block text-primary-blue">Funding is Here.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
          Benvolo is the all-in-one platform that uses AI to find your perfect grant matches, draft compelling applications, and ensure your language is compliance-ready. Stop juggling spreadsheets and start focusing on your mission.
        </p>

        <div className="mt-10 max-w-xl mx-auto scroll-mt-32" id="waitlist">
          <WaitlistForm buttonText="Request Early Access" />
          <p className="mt-4 text-sm text-gray-500">
            Join the waitlist to be the first to know when we launch. No commitment, no spam.
          </p>
        </div>

        <div className="mt-16 relative">
          <div className="relative mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl overflow-hidden group">
            <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50 aspect-[16/9] flex items-center justify-center relative">
               <img 
                 src="https://picsum.photos/seed/benvolo-dashboard/1200/675" 
                 alt="Benvolo Dashboard Preview" 
                 className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
               <div className="absolute top-8 left-8 right-8 flex gap-4">
                 <div className="h-4 w-32 bg-white/40 rounded-full animate-pulse"></div>
                 <div className="h-4 w-20 bg-white/40 rounded-full animate-pulse"></div>
               </div>
               <div className="absolute bottom-8 left-8 p-6 bg-white/90 backdrop-blur rounded-xl shadow-xl max-w-xs text-left border border-white/20">
                  <div className="text-primary-blue font-bold text-sm mb-1 uppercase tracking-wider">AI Insight</div>
                  <p className="text-slate-800 text-sm font-medium">"Based on your project goals, the NSF Smart & Connected Communities grant is a 94% match."</p>
               </div>
            </div>
          </div>
          
          <div className="hidden lg:block absolute -left-12 top-1/4 w-48 h-32 bg-white rounded-xl shadow-lg border border-gray-100 p-4 transform -rotate-6 z-20">
             <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="text-[10px] font-bold text-gray-400 uppercase">Compliance Pass</div>
             </div>
             <div className="h-1.5 w-full bg-gray-100 rounded-full mb-1"></div>
             <div className="h-1.5 w-2/3 bg-gray-100 rounded-full mb-1"></div>
             <div className="h-1.5 w-3/4 bg-gray-100 rounded-full"></div>
          </div>
          <div className="hidden lg:block absolute -right-8 bottom-1/4 w-56 h-36 bg-white rounded-xl shadow-xl border border-gray-100 p-4 transform rotate-3 z-20">
             <div className="text-xs font-bold text-primary-blue mb-2">Application Progress</div>
             <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px]">
                   <span>NIH R01 Phase I</span>
                   <span className="text-blue-500">85%</span>
                </div>
                <div className="w-full h-2 bg-blue-50 rounded-full overflow-hidden">
                   <div className="w-[85%] h-full bg-secondary-blue"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;