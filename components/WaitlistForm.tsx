import React, { useState, useEffect } from 'react';
import EnrichmentModal from './EnrichmentModal.tsx';

interface WaitlistFormProps {
  buttonText: string;
  dark?: boolean;
}

const WaitlistForm: React.FC<WaitlistFormProps> = ({ buttonText, dark = false }) => {
  const [email, setEmail] = useState('');
  const [utmData, setUtmData] = useState({
    referral_source: 'direct',
    utm_medium: 'none',
    utm_campaign: 'none'
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'enriching' | 'error'>('idle');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setUtmData({
      referral_source: urlParams.get('utm_source') || urlParams.get('ref') || 'direct',
      utm_medium: urlParams.get('utm_medium') || 'none',
      utm_campaign: urlParams.get('utm_campaign') || 'none'
    });
  }, []);

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    
    try {
      // LIVE FUNCTION URL from your deployment
      const FUNCTION_URL = 'https://us-central1-gen-lang-client-0874865941.cloudfunctions.net/addWaitlist';
      
      const response = await fetch(FUNCTION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          ...utmData, 
          signed_up_at: new Date().toISOString(),
          type: 'initial' 
        }),
      });
      
      if (!response.ok) throw new Error('Submission failed');
      
      setStatus('enriching');
    } catch (err) {
      console.error('Waitlist Error:', err);
      setStatus('error');
    }
  };

  const handleEnrichment = async (enrichmentData: any) => {
    try {
      const FUNCTION_URL = 'https://us-central1-gen-lang-client-0874865941.cloudfunctions.net/addWaitlist';

      await fetch(FUNCTION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...enrichmentData, type: 'enrichment' }),
      });
      
      setStatus('success');
    } catch (err) {
      console.error('Enrichment Error:', err);
      setStatus('success');
    }
  };

  if (status === 'success') {
    return (
      <div className={`p-5 rounded-2xl flex items-center gap-4 border transition-all animate-in fade-in zoom-in duration-500 ${
        dark ? 'bg-white/10 border-white/20 text-white' : 'bg-green-50 border-green-100 text-green-800'
      }`}>
        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
          <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="text-left">
          <p className="font-bold text-lg">Welcome to Benvolo!</p>
          <p className="text-sm opacity-90">You're confirmed. Watch your inbox for updates.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {status === 'enriching' && (
        <EnrichmentModal 
          email={email} 
          referral_source={utmData.referral_source}
          utm_medium={utmData.utm_medium}
          utm_campaign={utmData.utm_campaign}
          onClose={() => setStatus('success')} 
          onSubmit={handleEnrichment}
        />
      )}
      
      <form onSubmit={handleSubmitEmail} className="flex flex-col sm:flex-row gap-4">
        <div className="flex-[2]">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@organization.org"
            required
            disabled={status === 'loading'}
            className={`w-full px-6 py-4 rounded-xl text-lg font-medium border-2 focus:outline-none focus:ring-4 focus:ring-accent-teal/20 transition-all shadow-sm ${
              dark 
                ? 'bg-white/10 border-white/20 text-white placeholder:text-blue-100/50 focus:border-white' 
                : 'bg-white border-gray-100 text-slate-900 focus:border-primary-blue'
            } ${status === 'error' ? 'border-red-400 focus:ring-red-100' : ''}`}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`flex-[1] whitespace-nowrap px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center sm:min-w-[200px] ${
            dark
              ? 'bg-accent-teal text-primary-blue hover:bg-white shadow-blue-900/40'
              : 'bg-primary-blue text-white hover:bg-opacity-90 shadow-blue-900/10'
          } disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {status === 'loading' ? (
            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : buttonText}
        </button>
      </form>
      {status === 'error' && (
        <div className="mt-4 flex items-center gap-2 text-red-500 animate-in slide-in-from-top-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-semibold">Please check your connection and try again.</p>
        </div>
      )}
    </div>
  );
};

export default WaitlistForm;