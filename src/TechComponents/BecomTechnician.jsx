import React, { useState } from 'react';
import TechRegister from '../Components/techRegistration';

const BecomeTechnician = () => {
  const [agreed, setAgreed] = useState(false);
  const [proceed, setProceed] = useState(false);

  const handleAgreementChange = (e) => {
    setAgreed(e.target.checked);
  };

  const handleProceed = () => {
    setProceed(true);
  };

  return (
    <div className="flex items-center justify-center items-center min-h-screen bg-stone-200 p-4">
      <div className="bg-white p-6 rounded-lg justify-center items-center shadow-md w-full max-w-xl-full">
        {!proceed ? (
          <div className="agreement-step">
            <h2 className="text-2xl font-bold mb-4">Become a Technician</h2>
            <p className="mb-4">Please read and agree to the terms below:</p>
            
            <div className="terms-box mb-4">
              <p className="mb-2">1. You must have relevant technical qualifications.</p>
              <p className="mb-2">2. You agree to follow all safety protocols.</p>
              <p className="mb-4">3. You will maintain professional standards.</p>
            </div>
            
            <div className="agreement-checkbox mb-4">
              <input
                type="checkbox"
                id="agreement"
                checked={agreed}
                onChange={handleAgreementChange}
                className="mr-2 leading-tight"
              />
              <label htmlFor="agreement" className="text-sm">I agree to the terms above</label>
            </div>
            
            <button 
              className={`w-full py-2 px-4 text-white font-semibold rounded-lg ${agreed ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed'}`} 
              onClick={handleProceed}
              disabled={!agreed}
            >
              Yes, Proceed
            </button>
          </div>
        ) : (
          <div className="application-step justify-center items-center">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Technician Application</h2>
            <p className="mb-4">Thank you for agreeing to our terms. Please fill out the application form below.</p>
           <div className="flex justify-center items-center"><TechRegister /></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BecomeTechnician;
