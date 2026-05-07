import React, { useState } from 'react';

const MedicalOnboarding = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-3xl mx-auto py-xl px-lg">
      <div className="mb-xl text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-md">
          <span className="material-symbols-outlined text-headline-xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>health_and_safety</span>
        </div>
        <h2 className="font-headline-xl text-headline-xl text-on-surface">Secure Medical Identity</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto">This information is only shared with medical professionals during an emergency triggered via SOS.</p>
      </div>

      <div className="flex items-center justify-between mb-xl relative max-w-md mx-auto">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex flex-col items-center gap-xs relative z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= s ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              {step > s ? <span className="material-symbols-outlined text-md">check</span> : s}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= s ? 'text-primary' : 'text-on-surface-variant'}`}>
              {s === 1 ? 'Personal' : s === 2 ? 'Conditions' : s === 3 ? 'Meds' : 'Contacts'}
            </span>
          </div>
        ))}
        <div className="absolute top-5 left-4 right-4 h-0.5 bg-surface-container-highest -z-0">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
        </div>
      </div>

      <div className="bg-white p-xl rounded-[2.5rem] shadow-xl shadow-primary/5 border border-outline-variant transition-all duration-500">
        {step === 1 && (
          <div className="space-y-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-2 gap-lg">
              <div className="space-y-xs">
                <label className="text-label-md font-bold text-on-surface-variant px-xs">Blood Type</label>
                <select className="w-full p-md bg-surface-container-low border border-outline-variant rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all">
                  <option>Select Blood Type</option>
                  <option>A+</option>
                  <option>B+</option>
                  <option>O+</option>
                </select>
              </div>
              <div className="space-y-xs">
                <label className="text-label-md font-bold text-on-surface-variant px-xs">Date of Birth</label>
                <input type="date" className="w-full p-md bg-surface-container-low border border-outline-variant rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" />
              </div>
            </div>
            <div className="space-y-xs">
              <label className="text-label-md font-bold text-on-surface-variant px-xs">Existing Allergies</label>
              <textarea placeholder="e.g. Peanuts, Penicillin, Dust..." className="w-full p-md bg-surface-container-low border border-outline-variant rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary outline-none min-h-[120px] transition-all"></textarea>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-lg animate-in fade-in slide-in-from-right-4 duration-500">
            <h4 className="font-headline-md text-headline-md mb-md">Medical Conditions</h4>
            <div className="grid grid-cols-1 gap-md">
              {['Asthma', 'Diabetes', 'Hypertension', 'Heart Disease'].map(cond => (
                <label key={cond} className="flex items-center justify-between p-md bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-colors">
                  <span className="font-medium">{cond}</span>
                  <input type="checkbox" className="w-6 h-6 rounded-lg accent-primary" />
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-lg mt-xl pt-lg border-t border-outline-variant">
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)} 
              className="flex-1 py-md border border-outline-variant text-on-surface-variant font-bold rounded-2xl hover:bg-surface-container-low transition-colors"
            >
              Back
            </button>
          )}
          <button 
            onClick={() => step < 4 ? setStep(step + 1) : alert('Profile Completed!')} 
            className="flex-[2] py-md bg-primary text-on-primary font-bold rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all"
          >
            {step === 4 ? 'Complete Profile' : 'Next Step'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicalOnboarding;
