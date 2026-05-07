import React from 'react';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
        <div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface">Welcome back, Arjun!</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Your journey to Kyoto begins in 3 days.</p>
        </div>
        <div className="flex gap-sm">
          <div className="bg-surface-container-highest px-md py-sm rounded-xl flex items-center gap-sm border border-outline-variant">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <div>
              <p className="text-label-md font-label-md text-on-surface-variant uppercase">Medical Status</p>
              <p className="text-body-md font-bold text-primary">Verified</p>
            </div>
          </div>
          <div className="bg-surface-container-highest px-md py-sm rounded-xl flex items-center gap-sm border border-outline-variant">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <div>
              <p className="text-label-md font-label-md text-on-surface-variant uppercase">Trust Score</p>
              <p className="text-body-md font-bold text-secondary">98 / 100</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        <div className="md:col-span-8 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col border border-outline-variant">
          <div className="relative h-64">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBit4jaBOL_emNnSUgGXrI2YeaKNRuBluaCyIctPS_dj0aJH4HN2atNkuZDXreURwrhg85QVxoWTSEVD0j26vOUGMoPNesZnuyhnpWxTVIRItAarG1AVLJba1sf0lfF4FiQu8AqPGciVvBem-Gn0CCA63gWtTqpHMnZp9BWh1uTIFe63GDBjJrhEABNdjui9RZPnPae8pEFrjmLV9BtCMZw_bUfLjp9EHVgvuJdUeY5k6Nac3kRgY80vYLD-VWneWOEaRDXQSMdn-o" 
              alt="Kyoto" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-md left-md text-white">
              <span className="bg-primary text-on-primary text-label-md px-sm py-1 rounded-full mb-xs inline-block">Active Trip</span>
              <h3 className="text-headline-xl font-headline-xl">Ancient Echoes: Kyoto Retreat</h3>
              <p className="flex items-center gap-xs text-body-md opacity-90">
                <span className="material-symbols-outlined text-sm">calendar_month</span> Oct 24 - Oct 31, 2024
              </p>
            </div>
          </div>
          <div className="p-md flex items-center justify-between">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white" 
                  src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDTGYeWAteCKeKcZPA_TQmPC5pxR-MBlxssNjWvBqE25KiJueH2s9f54pRntduIIaaFLr52iImRLPBi21VLDqS18g8xoriovsgfZL7aEH_2MqVB7IjPMeMyz8geb-4YQGa9mhUwYSXZcvX9AKhr2Dz7eHd5eg9z01EKjDCiEZt0IwH_ztdgJtGZCqqhG5E1Yuu-EVvLI8gZZ7e16GmlAJF8e8-mrhAkUnDL6BXFSYyZcEwjFBbmf0SupsYSWt-Kl8BNftW9YYpUqO0`} 
                  alt={`Member ${i}`} 
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-surface-container-high border-2 border-white flex items-center justify-center text-label-md font-bold text-on-surface-variant">+2</div>
            </div>
            <button className="text-primary font-bold flex items-center gap-xs hover:underline">
              View Itinerary <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="md:col-span-4 space-y-lg">
          <div className="bg-white p-lg rounded-xl shadow-sm border border-outline-variant flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h4 className="font-headline-md text-headline-md text-on-surface">Next Stop</h4>
              <span className="bg-secondary-fixed-dim text-on-secondary-fixed px-sm py-1 rounded-full text-label-md">In 2h 15m</span>
            </div>
            <div className="flex gap-md items-start">
              <div className="bg-primary-container/10 p-md rounded-lg text-primary">
                <span className="material-symbols-outlined text-headline-lg">restaurant</span>
              </div>
              <div>
                <p className="font-bold text-body-md">Kaiseki Dinner Experience</p>
                <p className="text-body-sm text-on-surface-variant">Gion District, Kyoto</p>
                <div className="mt-sm flex items-center gap-base">
                  <span className="material-symbols-outlined text-sm text-secondary">star</span>
                  <span className="text-label-md text-secondary">AI Match: 98%</span>
                </div>
              </div>
            </div>
            <button className="w-full py-sm bg-surface-container-high text-on-surface font-bold rounded-lg hover:bg-surface-variant transition-colors">
              Get Directions
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-outline-variant overflow-hidden h-48 relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5FMQVxbwnNX3jWX9NZjQ_v6AzC0_wt6ZxM2Oiqy-8VZyKBcYZdp0A28KZ6cUGdjB2cpmqF8Q26gfZXpTou1QRRAkDGmncrbv8R1N_9W8RYy0ceMo1iH9ILmaaRY0-mMJrZLJv_wvjSAdUe0ZAkS-uO_76sQiO9x0I4fblAP0jgVxp5LTvzgMseJvjc6nLrVNj1WczJ1MeoV8Drrmg4dQA3doDoPZ6Mh9QWj-BkM7AJCBUjf2emYZH1BmKVaW7jsZ3rFya_gUvx7k" 
              alt="Map" 
            />
            <div className="absolute top-sm left-sm bg-white/90 backdrop-blur px-sm py-1 rounded-lg text-label-md font-bold flex items-center gap-xs">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              Current Location: Gion
            </div>
          </div>
        </div>

        <div className="md:col-span-4 bg-white p-lg rounded-xl shadow-sm border border-outline-variant flex flex-col gap-md">
          <h4 className="font-headline-md text-headline-md text-on-surface mb-xs">Group Activity</h4>
          <div className="space-y-md">
            <div className="flex gap-sm">
              <img className="w-10 h-10 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALzXwnLgV-vD_hh2YMaf3hlR_R-e_qrNHA-a3YCF1nH4-VzhwR8mdyWXqtS-DfP5HVohliKb7p1RCwaIxEnKpp5J17uv-dABxPE5aIoi5IN6HdB-l1GONVlz6NKyuNfbXnUCLB3ZgmdlHL681C20Lj2f7_FyTHcgXxveWx157CX3vN40lHfF8pVEpBuSEE2FRVMKXIkC_Kjvq7_xgnTeXAz-WKspfd9fJeXs1Fz2X8qW-PyDbmh_psJqC9ORPQbQ2qNhCBLJt0BgI" alt="Maya" />
              <div>
                <p className="text-body-sm"><span className="font-bold">Maya</span> shared 4 photos from Fushimi Inari.</p>
                <p className="text-label-md text-on-surface-variant">15 mins ago</p>
              </div>
            </div>
            <div className="flex gap-sm">
              <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary">
                <span className="material-symbols-outlined">health_and_safety</span>
              </div>
              <div>
                <p className="text-body-sm"><span className="font-bold">Safety Alert:</span> Moderate rainfall expected tomorrow.</p>
                <p className="text-label-md text-on-surface-variant">1 hour ago</p>
              </div>
            </div>
          </div>
          <button className="mt-auto text-on-surface-variant font-label-md hover:text-primary flex items-center justify-center py-xs border-t border-outline-variant">
            View All Activity
          </button>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <div className="bg-primary/5 p-lg rounded-xl border border-primary/20 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-primary mb-sm">medical_information</span>
              <h5 className="font-bold text-body-lg mb-xs">Travel Medical Prep</h5>
              <p className="text-body-sm text-on-surface-variant">Your prescriptions are updated for Japan. Emergency clinics in Kyoto mapped.</p>
            </div>
            <button className="mt-md text-primary font-bold text-label-md flex items-center gap-xs">Check Vault <span className="material-symbols-outlined text-sm">open_in_new</span></button>
          </div>
          <div className="bg-secondary/5 p-lg rounded-xl border border-secondary/20 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-secondary mb-sm">shopping_basket</span>
              <h5 className="font-bold text-body-lg mb-xs">Culinary Matching</h5>
              <p className="text-body-sm text-on-surface-variant">Found 3 Ramen shops nearby that match your dietary profile (Gluten-Free).</p>
            </div>
            <button className="mt-md text-secondary font-bold text-label-md flex items-center gap-xs">Explore Hub <span className="material-symbols-outlined text-sm">open_in_new</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
