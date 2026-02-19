
import React, { useState } from 'react';

interface EnrichmentModalProps {
  email: string;
  referral_source: string;
  utm_medium: string;
  utm_campaign: string;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
}

const EnrichmentModal: React.FC<EnrichmentModalProps> = ({ 
  email, 
  referral_source, 
  utm_medium, 
  utm_campaign, 
  onClose, 
  onSubmit 
}) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    job_title: '',
    linkedin_url: '',
    org_name: '',
    org_type: '',
    org_size: '',
    org_website: '',
    biggest_challenge: '',
    grants_per_year: '',
    current_tools: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ 
      ...formData, 
      email, 
      referral_source, 
      utm_medium, 
      utm_campaign,
      enriched_at: new Date().toISOString() 
    });
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-blue/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in slide-in-from-bottom-8 duration-500">
        
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-100">
          <div 
            className="h-full bg-secondary-blue transition-all duration-500 ease-out" 
            style={{ width: `${step === 1 ? '50%' : '100%'}` }}
          />
        </div>

        {/* Header - Value Centric */}
        <div className="pt-10 px-10 pb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {step === 1 ? "Tell us about yourself" : "Tell us about your organization"}
          </h2>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed">
            {step === 1 
              ? "We'll use these details to personalize your workspace and communication." 
              : "Help us prioritize the funding sources that match your specific goals."}
          </p>
        </div>

        {/* Form Body */}
        <div className="px-10 pb-10">
          {step === 1 ? (
            <form onSubmit={handleNext} className="space-y-4 animate-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">First Name</label>
                  <input required name="first_name" value={formData.first_name} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="Jane" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Last Name</label>
                  <input required name="last_name" value={formData.last_name} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Your Role</label>
                <input required name="job_title" value={formData.job_title} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="e.g. Executive Director, Founder" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">LinkedIn URL (Optional)</label>
                <input name="linkedin_url" value={formData.linkedin_url} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="linkedin.com/in/username" />
              </div>

              <div className="pt-4 flex flex-col items-center gap-4">
                <button 
                  type="submit"
                  className="w-full py-4 bg-primary-blue text-white rounded-2xl font-bold hover:bg-secondary-blue transition-all shadow-xl shadow-blue-900/10 active:scale-[0.98]"
                >
                  Continue
                </button>
                <button type="button" onClick={onClose} className="text-slate-400 font-semibold hover:text-slate-600 transition-colors text-sm">
                  Skip for now
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Organization Name</label>
                <input required name="org_name" value={formData.org_name} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="e.g. Future Labs" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Org Type</label>
                  <select required name="org_type" value={formData.org_type} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Select...</option>
                    <option value="non-profit">Non-profit</option>
                    <option value="social-enterprise">Social Enterprise</option>
                    <option value="small-business">Small Business</option>
                    <option value="tech-startup">Tech Startup</option>
                    <option value="biotech-life-sciences">Biotech / Life Sciences</option>
                    <option value="research-institution">Research Institution</option>
                    <option value="government-entity">Government Entity</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Website (Optional)</label>
                  <input name="org_website" value={formData.org_website} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all" placeholder="https://..." />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Grants / Year</label>
                  <select required name="grants_per_year" value={formData.grants_per_year} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Select...</option>
                    <option value="1-5">1–5</option>
                    <option value="6-20">6–20</option>
                    <option value="21-50">21–50</option>
                    <option value="50+">50+</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Current Tool</label>
                  <select required name="current_tools" value={formData.current_tools} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Using now...</option>
                    <option value="Spreadsheets">Spreadsheets</option>
                    <option value="Instrumentl">Instrumentl</option>
                    <option value="OpenGrants">OpenGrants</option>
                    <option value="None">None / Manual</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Primary Challenge</label>
                <select required name="biggest_challenge" value={formData.biggest_challenge} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-accent-teal/10 focus:border-accent-teal outline-none transition-all appearance-none cursor-pointer">
                  <option value="">What's your main bottleneck?</option>
                  <option value="Finding grants">Finding the right grants</option>
                  <option value="Writing applications">Drafting narratives</option>
                  <option value="Compliance">Compliance & language</option>
                  <option value="Tracking">Deadline management</option>
                </select>
              </div>

              <div className="pt-4 flex flex-col items-center gap-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-primary-blue text-white rounded-2xl font-bold hover:bg-secondary-blue transition-all shadow-xl shadow-blue-900/10 active:scale-[0.98] flex items-center justify-center"
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : "Finish Profile"}
                </button>
                <button type="button" onClick={() => setStep(1)} className="text-slate-400 font-semibold hover:text-slate-600 transition-colors text-sm">
                  Back
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrichmentModal;
