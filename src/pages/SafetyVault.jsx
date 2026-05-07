import React from 'react';

const SafetyVault = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg">
      <div className="bg-error-container/30 p-lg rounded-3xl border-2 border-error/20 flex flex-col md:flex-row items-center justify-between gap-md animate-pulse hover:animate-none transition-all">
        <div className="flex items-center gap-lg">
          <div className="w-16 h-16 rounded-full bg-error flex items-center justify-center text-white shadow-lg shadow-error/20">
            <span className="material-symbols-outlined text-headline-xl" style={{ fontVariationSettings: "'FILL' 1" }}>sos</span>
          </div>
          <div>
            <h3 className="font-headline-md text-headline-md text-error font-bold tracking-tight">EMERGENCY PROTOCOL ACTIVE</h3>
            <p className="text-body-md text-on-error-container">Tap the SOS button to alert local authorities and your travel group immediately.</p>
          </div>
        </div>
        <button className="px-xl py-md bg-error text-white font-bold rounded-2xl shadow-xl hover:bg-error/90 active:scale-95 transition-all uppercase tracking-widest">Trigger SOS</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        <div className="md:col-span-8 space-y-lg">
          <header className="mb-md">
            <h2 className="font-headline-xl text-headline-xl text-on-surface">Safety Vault</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Secure access to medical records and emergency support.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
            <div className="bg-white p-lg rounded-3xl shadow-sm border border-outline-variant flex flex-col gap-md relative overflow-hidden group hover:border-primary transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">medical_information</span>
              </div>
              <h4 className="font-headline-md text-headline-md">Your Medical ID</h4>
              <div className="space-y-sm">
                <div className="flex justify-between border-b border-outline-variant pb-xs">
                  <span className="text-body-sm text-on-surface-variant">Blood Type</span>
                  <span className="font-bold text-error">B+ Positive</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant pb-xs">
                  <span className="text-body-sm text-on-surface-variant">Allergies</span>
                  <span className="font-bold">Penicillin, Peanuts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body-sm text-on-surface-variant">Medication</span>
                  <span className="font-bold">EpiPen (In Backpack)</span>
                </div>
              </div>
              <button className="mt-md text-primary font-bold text-label-md flex items-center gap-xs">View Full Profile <span className="material-symbols-outlined text-sm">open_in_new</span></button>
            </div>

            <div className="bg-white p-lg rounded-3xl shadow-sm border border-outline-variant flex flex-col gap-md">
              <h4 className="font-headline-md text-headline-md">Group Health Radar</h4>
              <div className="flex -space-x-3 mb-xs">
                {[1, 2, 3].map(i => (
                  <div key={i} className="relative">
                    <img className="w-12 h-12 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTGYeWAteCKeKcZPA_TQmPC5pxR-MBlxssNjWvBqE25KiJueH2s9f54pRntduIIaaFLr52iImRLPBi21VLDqS18g8xoriovsgfZL7aEH_2MqVB7IjPMeMyz8geb-4YQGa9mhUwYSXZcvX9AKhr2Dz7eHd5eg9z01EKjDCiEZt0IwH_ztdgJtGZCqqhG5E1Yuu-EVvLI8gZZ7e16GmlAJF8e8-mrhAkUnDL6BXFSYyZcEwjFBbmf0SupsYSWt-Kl8BNftW9YYpUqO0" alt="Avatar" />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                  </div>
                ))}
              </div>
              <p className="text-body-sm text-on-surface-variant">All 5 group members are currently in safe zones with updated medical IDs.</p>
              <button className="mt-auto py-sm bg-surface-container-high font-bold rounded-xl text-on-surface-variant hover:text-primary transition-colors">Manage Permissions</button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="p-lg border-b border-outline-variant flex justify-between items-center">
              <h4 className="font-headline-md text-headline-md">Nearest Support</h4>
              <span className="bg-primary/10 text-primary px-sm py-1 rounded-full text-label-md font-bold">2.4km Away</span>
            </div>
            <div className="relative h-64">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5FMQVxbwnNX3jWX9NZjQ_v6AzC0_wt6ZxM2Oiqy-8VZyKBcYZdp0A28KZ6cUGdjB2cpmqF8Q26gfZXpTou1QRRAkDGmncrbv8R1N_9W8RYy0ceMo1iH9ILmaaRY0-mMJrZLJv_wvjSAdUe0ZAkS-uO_76sQiO9x0I4fblAP0jgVxp5LTvzgMseJvjc6nLrVNj1WczJ1MeoV8Drrmg4dQA3doDoPZ6Mh9QWj-BkM7AJCBUjf2emYZH1BmKVaW7jsZ3rFya_gUvx7k" alt="Hospital Map" />
              <div className="absolute top-md left-md bg-white p-md rounded-2xl shadow-xl flex items-center gap-md">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined">local_hospital</span>
                </div>
                <div>
                  <p className="font-bold text-body-md">Kyoto International Hospital</p>
                  <p className="text-body-sm text-on-surface-variant italic">Open 24/7 • English Speaking</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="md:col-span-4 space-y-lg pt-16">
          <div className="bg-primary p-lg rounded-3xl text-on-primary shadow-xl shadow-primary/20">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              <h4 className="font-headline-md text-headline-md">AI Safety Monitor</h4>
            </div>
            <p className="text-body-md mb-xl opacity-90 italic">"Gion district is currently at safe levels. I've noted the location of 3 police booths on your walking route."</p>
            <div className="space-y-sm">
              <div className="flex items-center gap-md p-sm bg-white/10 rounded-xl">
                <span className="material-symbols-outlined text-headline-md">verified_user</span>
                <span className="text-body-sm font-bold">Encrypted Connection</span>
              </div>
              <div className="flex items-center gap-md p-sm bg-white/10 rounded-xl">
                <span className="material-symbols-outlined text-headline-md">contact_emergency</span>
                <span className="text-body-sm font-bold">Trusted Contacts Alerted</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-lg rounded-3xl shadow-sm border border-outline-variant flex flex-col gap-md">
            <h4 className="font-headline-md text-headline-md">Emergency Protocols</h4>
            <div className="space-y-md">
              {['Lost Passport', 'Medical Emergency', 'Natural Disaster'].map(item => (
                <div key={item} className="flex items-center justify-between p-sm hover:bg-surface-container-low rounded-xl cursor-pointer transition-colors group">
                  <span className="text-body-sm font-medium">{item}</span>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SafetyVault;
