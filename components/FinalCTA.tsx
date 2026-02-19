import React from 'react';
import WaitlistForm from './WaitlistForm.tsx';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-primary-blue relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent-teal opacity-10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-secondary-blue opacity-10 blur-[100px] rounded-full"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl font-extrabold text-white sm:text-5xl mb-6">
          Don't Miss Out. A Better Way to Fund Your Mission is Coming.
        </h2>
        <p className="text-blue-100 text-xl mb-10 opacity-80">
          Join the waitlist and get ready to transform your organization's funding strategy.
        </p>
        <div className="max-w-xl mx-auto">
          <WaitlistForm buttonText="Get Notified" dark={true} />
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;