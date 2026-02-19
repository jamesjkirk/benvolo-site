
import React, { useState } from 'react';

const faqs = [
  {
    q: "Who is Benvolo for?",
    a: "Benvolo is designed for any organization that relies on grant funding, including non-profits, social enterprises, for-profit startups (especially those seeking SBIR/STTR), biotech firms, research institutions, and government entities."
  },
  {
    q: "Is Benvolo only for non-profits?",
    a: "No. Our platform is built for any organization seeking non-dilutive funding. This includes tech startups looking for innovation grants (SBIR/STTR), biotech firms, research labs at universities, and small businesses focused on growth and community development."
  },
  {
    q: "When will Benvolo launch?",
    a: "We are preparing for our private beta launch soon. Sign up for the waitlist to get priority access and launch announcements."
  },
  {
    q: "What kind of grants will be on the platform?",
    a: "Our platform aggregates grants from a wide range of public and private sources, including federal (Grants.gov), state agencies, and major foundations. We cover innovation, research, social impact, and community development programs."
  },
  {
    q: "Is there a cost to join the waitlist?",
    a: "No, joining the waitlist is completely free and does not require any commitment. Waitlist members will receive exclusive early-bird pricing when we launch."
  }
];

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-6">
      <button 
        className="flex justify-between items-center w-full text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-gray-900">{q}</span>
        <svg 
          className={`w-6 h-6 text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`mt-4 text-gray-600 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        {a}
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
