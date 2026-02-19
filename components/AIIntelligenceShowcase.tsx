
import React, { useState } from 'react';

type FeatureTab = 'discovery' | 'drafting' | 'compliance';

const AIIntelligenceShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeatureTab>('discovery');

  const content = {
    discovery: {
      label: "Discovery",
      title: "Precision Matching",
      description: "Our AI doesn't just search keywords; it understands context. We match your specific mission objectives against thousands of active opportunities.",
      aiAdvantage: "Reduces search time by 90% and increases relevant matches by 4x.",
      uiPreview: (
        <div className="bg-slate-900 rounded-xl p-6 text-white font-mono text-sm shadow-2xl h-full border border-white/10">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-white/40 text-xs">benvolo-ai-engine.log</span>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="text-accent-teal">[MATCHING]</span>
              <span>Analyzing "Clean Water Initiative"...</span>
            </div>
            <div className="flex gap-3 text-blue-300">
              <span className="text-accent-teal">[SUCCESS]</span>
              <span>Found: Global Sustainability Grant 2024</span>
            </div>
            <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-accent-teal">Match Score: 98%</span>
                <span className="text-[10px] bg-accent-teal/20 px-2 py-0.5 rounded text-accent-teal uppercase tracking-widest font-sans">High Probability</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed font-sans italic">
                "Reasoning: Your work in decentralized filtration aligns perfectly with Objective 3.2 (Infrastructure Innovation)."
              </p>
            </div>
          </div>
        </div>
      )
    },
    drafting: {
      label: "Drafting",
      title: "Impact-Driven Writing",
      description: "Beat writer's block with drafts that echo your voice but are optimized for what reviewers are actually looking for.",
      aiAdvantage: "Go from concept to full narrative draft in under 15 minutes.",
      uiPreview: (
        <div className="bg-white rounded-xl p-6 text-slate-800 shadow-2xl h-full border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-primary-blue uppercase tracking-widest">AI Writing Assistant</span>
            <span className="text-[10px] text-slate-400">Word Count: 420</span>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-blue-50/50 rounded-lg border-l-4 border-secondary-blue">
              <p className="text-xs font-medium text-slate-500 mb-2">Original Prompt:</p>
              <p className="text-sm italic">"Explain why our solar project matters to the local community."</p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-1 bg-accent-teal text-[8px] font-bold text-primary-blue uppercase rounded-bl">AI Draft</div>
              <p className="text-sm leading-relaxed">
                "By integrating decentralized solar arrays, we aren't just lowering utility costs; we are <span className="bg-yellow-100 border-b-2 border-yellow-400">fostering regional energy resilience</span> and providing local jobs in the emerging green-tech sector..."
              </p>
            </div>
            <button className="w-full py-2 bg-primary-blue text-white rounded text-xs font-bold hover:bg-secondary-blue transition-colors">
              Make More Persuasive →
            </button>
          </div>
        </div>
      )
    },
    compliance: {
      label: "Compliance",
      title: "The Compliance Guardrail",
      description: "Your key differentiator. Our engine scans for 'red flag' phrases that trigger federal rejections and suggests safer, data-backed alternatives.",
      aiAdvantage: "Reduces risk of technical disqualification by up to 85%.",
      uiPreview: (
        <div className="bg-slate-50 rounded-xl p-6 text-slate-800 shadow-2xl h-full border border-gray-200">
          <div className="flex items-center gap-2 mb-6 text-red-600 font-bold text-xs uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Compliance Scan Active
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-white border border-red-100 rounded-lg shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-red-500 uppercase">Warning: Subjective Term</span>
                <span className="text-[10px] text-slate-400">Level: Moderate</span>
              </div>
              <p className="text-sm mb-3">"...we feel that our impact is <span className="bg-red-100 line-through text-red-700 font-bold">significant</span> across the board..."</p>
              <div className="mt-3 p-3 bg-green-50 rounded border border-green-100 flex items-center gap-3">
                <div className="text-green-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-green-700 uppercase">Suggested Alternative</p>
                  <p className="text-xs text-green-800">"...impact resulted in a <span className="font-bold underline">22% increase</span> in year-over-year..."</p>
                </div>
              </div>
            </div>
            <div className="text-center text-[10px] text-slate-400 italic">
              "Reviewers prefer empirical metrics over qualitative adjectives."
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <section id="advantage" className="py-24 bg-white border-y border-gray-100 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-base font-semibold text-secondary-blue tracking-wide uppercase mb-2">The Benvolo Advantage</h2>
            <h3 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
              Grant Intelligence That Works For You
            </h3>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We've automated the most tedious parts of the grant lifecycle so you can stay focused on your mission, not the paperwork.
            </p>

            <div className="space-y-4">
              {(Object.keys(content) as FeatureTab[]).map((tabId) => (
                <button
                  key={tabId}
                  onClick={() => setActiveTab(tabId)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border ${
                    activeTab === tabId
                      ? 'bg-primary-blue border-primary-blue text-white shadow-xl translate-x-2'
                      : 'bg-gray-50 border-gray-100 text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-lg font-bold ${activeTab === tabId ? 'text-white' : 'text-primary-blue'}`}>
                      {content[tabId].label}
                    </span>
                    {activeTab === tabId && (
                      <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${activeTab === tabId ? 'text-blue-100' : 'text-gray-500'}`}>
                    {content[tabId].description}
                  </p>
                  {activeTab === tabId && (
                    <div className="mt-4 pt-4 border-t border-white/20 text-xs font-bold text-accent-teal uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent-teal rounded-full"></span>
                      {content[tabId].aiAdvantage}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/3] relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full"></div>
              
              {/* Feature Preview Container */}
              <div className="relative h-full animate-in fade-in slide-in-from-right-4 duration-500">
                {content[activeTab].uiPreview}
              </div>
            </div>
            
            {/* Context Label */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-white p-4 rounded-xl shadow-lg border border-gray-100 max-w-[200px] hidden md:block">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <p className="text-xs font-bold text-slate-800">Secure AI Environment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIIntelligenceShowcase;
