import React from 'react';

const HiddenGems = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg h-[calc(100vh-120px)] flex flex-col">
      <header className="flex justify-between items-end shrink-0">
        <div>
          <div className="flex items-center gap-sm mb-xs">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
            <span className="text-label-md font-bold text-secondary uppercase tracking-wider">AI Prioritization: Medium</span>
          </div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface">Gem Discovery</h2>
        </div>
        <div className="flex bg-surface-container-high p-1 rounded-2xl shadow-inner">
          <button className="px-lg py-sm rounded-xl bg-white shadow-sm font-bold text-body-sm text-primary">Map View</button>
          <button className="px-lg py-sm rounded-xl text-on-surface-variant font-bold text-body-sm hover:bg-white/50 transition-all">List View</button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-lg min-h-0 overflow-hidden">
        <div className="flex-1 relative rounded-[2.5rem] overflow-hidden border border-outline-variant shadow-lg group">
          <img 
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5FMQVxbwnNX3jWX9NZjQ_v6AzC0_wt6ZxM2Oiqy-8VZyKBcYZdp0A28KZ6cUGdjB2cpmqF8Q26gfZXpTou1QRRAkDGmncrbv8R1N_9W8RYy0ceMo1iH9ILmaaRY0-mMJrZLJv_wvjSAdUe0ZAkS-uO_76sQiO9x0I4fblAP0jgVxp5LTvzgMseJvjc6nLrVNj1WczJ1MeoV8Drrmg4dQA3doDoPZ6Mh9QWj-BkM7AJCBUjf2emYZH1BmKVaW7jsZ3rFya_gUvx7k" 
            alt="Exploration Map" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent pointer-events-none"></div>
          
          <div className="absolute top-1/2 left-1/3 group/pin cursor-pointer">
            <div className="w-8 h-8 bg-secondary rounded-full border-4 border-white shadow-xl animate-pulse flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-sm">diamond</span>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-sm bg-white p-md rounded-2xl shadow-2xl border border-outline-variant w-48 opacity-0 group-hover/pin:opacity-100 transition-all scale-95 group-hover/pin:scale-100 origin-top">
              <img className="w-full h-24 object-cover rounded-xl mb-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtP29Z19C6_vR_6C-mXhN6Z9J7P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9" alt="Moss Temple" />
              <p className="font-bold text-body-sm mb-xs">Otagi Nenbutsu-ji</p>
              <div className="flex items-center gap-xs text-[10px] text-secondary font-bold uppercase">
                <span className="material-symbols-outlined text-[12px]">schedule</span> 15m away
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:w-96 flex flex-col gap-lg overflow-y-auto custom-scrollbar pr-xs">
          <div className="bg-white p-lg rounded-[2rem] border border-outline-variant shadow-sm shrink-0">
            <h4 className="font-headline-md text-headline-md mb-md">Nearby Secrets</h4>
            <div className="space-y-md">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex gap-md p-sm hover:bg-surface-container-low rounded-2xl transition-all cursor-pointer border border-transparent hover:border-outline-variant">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBit4jaBOL_emNnSUgGXrI2YeaKNRuBluaCyIctPS_dj0aJH4HN2atNkuZDXreURwrhg85QVxoWTSEVD0j26vOUGMoPNesZnuyhnpWxTVIRItAarG1AVLJba1sf0lfF4FiQu8AqPGciVvBem-Gn0CCA63gWtTqpHMnZp9BWh1uTIFe63GDBjJrhEABNdjui9RZPnPae8pEFrjmLV9BtCMZw_bUfLjp9EHVgvuJdUeY5k6Nac3kRgY80vYLD-VWneWOEaRDXQSMdn-o" alt="Gem" />
                  </div>
                  <div>
                    <h5 className="font-bold text-body-md line-clamp-1">Bamboo Path North</h5>
                    <p className="text-body-sm text-on-surface-variant line-clamp-2 italic mb-sm text-[12px]">A quiet alternative to the main Arashiyama grove.</p>
                    <div className="flex gap-sm">
                      <span className="text-[10px] font-bold text-primary uppercase bg-primary/5 px-2 py-0.5 rounded-full">Quiet</span>
                      <span className="text-[10px] font-bold text-secondary uppercase bg-secondary/5 px-2 py-0.5 rounded-full">No Crowds</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-inverse-surface text-white p-lg rounded-[2rem] shadow-xl shrink-0">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-secondary">auto_awesome</span>
              <h4 className="font-headline-md text-headline-md">Local Story</h4>
            </div>
            <p className="text-body-sm opacity-80 leading-relaxed mb-xl italic">"According to local folklore, the 1200 stone figures at Otagi were carved by ordinary people, each with a unique expression representing their own joy."</p>
            <button className="w-full py-md bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-bold transition-all">Explore Story Map</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default HiddenGems;
