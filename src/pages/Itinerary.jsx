import React from 'react';

const Itinerary = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg">
      <div className="bg-secondary-container/10 p-md rounded-2xl border border-secondary-container/30 flex items-center justify-between">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-secondary animate-bounce">wb_sunny</span>
          <p className="text-body-md"><span className="font-bold">Dynamic Adaptation:</span> 80% chance of rain tomorrow. AI recommends swapping Gion walking tour with Kyoto Museum.</p>
        </div>
        <button className="px-lg py-sm bg-secondary text-on-secondary font-bold rounded-xl shadow-sm">Adapt Now</button>
      </div>

      <header className="flex justify-between items-end mb-xl">
        <div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface">Kyoto Exploration</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant italic">Ancient temples and secret gardens.</p>
        </div>
        <div className="flex bg-surface-container-high p-1 rounded-xl">
          <button className="px-md py-2 rounded-lg bg-white shadow-sm font-bold text-body-sm">Timeline View</button>
          <button className="px-md py-2 rounded-lg text-on-surface-variant font-bold text-body-sm">Map View</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        <div className="lg:col-span-8 space-y-xl">
          {[1, 2].map((day) => (
            <section key={day} className="relative pl-lg border-l-2 border-outline-variant space-y-lg">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">D{day}</div>
              <div className="flex justify-between items-center">
                <h3 className="font-headline-md text-headline-md">Day {day}: Historical Gion</h3>
                <span className="text-body-sm text-on-surface-variant">Oct {23 + day}, 2024</span>
              </div>
              
              <div className="grid gap-md">
                <div className="bg-white p-md rounded-xl shadow-sm border border-outline-variant flex gap-md group hover:border-primary transition-colors cursor-pointer">
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBit4jaBOL_emNnSUgGXrI2YeaKNRuBluaCyIctPS_dj0aJH4HN2atNkuZDXreURwrhg85QVxoWTSEVD0j26vOUGMoPNesZnuyhnpWxTVIRItAarG1AVLJba1sf0lfF4FiQu8AqPGciVvBem-Gn0CCA63gWtTqpHMnZp9BWh1uTIFe63GDBjJrhEABNdjui9RZPnPae8pEFrjmLV9BtCMZw_bUfLjp9EHVgvuJdUeY5k6Nac3kRgY80vYLD-VWneWOEaRDXQSMdn-o" alt="Kiyomizu-dera" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="text-label-md font-bold text-primary">09:00 AM - 11:30 AM</p>
                      <span className="material-symbols-outlined text-outline group-hover:text-primary">more_vert</span>
                    </div>
                    <h4 className="font-bold text-body-lg">Kiyomizu-dera Temple Visit</h4>
                    <p className="text-body-sm text-on-surface-variant italic">Estimated crowd: Low • Best for photos</p>
                  </div>
                </div>

                <div className="bg-secondary/5 p-md rounded-xl border border-secondary/20 flex gap-md relative">
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtP29Z19C6_vR_6C-mXhN6Z9J7P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9" alt="Hidden Gem" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-xs mb-xs">
                      <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
                      <span className="text-label-md font-bold text-secondary uppercase">Hidden Gem</span>
                    </div>
                    <h4 className="font-bold text-body-lg">Secret Moss Garden Teahouse</h4>
                    <p className="text-body-sm text-on-surface-variant">Only 5 visitors allowed per hour. AI secured your slot.</p>
                  </div>
                  <button className="absolute right-md bottom-md bg-secondary text-on-secondary px-sm py-1 rounded-lg text-label-md font-bold">Confirmed</button>
                </div>
              </div>
            </section>
          ))}
        </div>

        <aside className="lg:col-span-4 space-y-lg">
          <div className="bg-white p-lg rounded-xl shadow-sm border border-outline-variant">
            <h4 className="font-headline-md text-headline-md mb-md">Trip Analytics</h4>
            <div className="space-y-md">
              <div className="flex justify-between items-center">
                <span className="text-body-sm text-on-surface-variant">Completion</span>
                <span className="font-bold text-primary">35%</span>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className="w-[35%] h-full bg-primary"></div>
              </div>
              <div className="grid grid-cols-2 gap-md pt-md">
                <div className="text-center p-md bg-surface-container-low rounded-xl">
                  <p className="text-headline-md font-bold text-on-surface">12</p>
                  <p className="text-label-md text-on-surface-variant">Spots Left</p>
                </div>
                <div className="text-center p-md bg-surface-container-low rounded-xl">
                  <p className="text-headline-md font-bold text-on-surface">4.2k</p>
                  <p className="text-label-md text-on-surface-variant">Steps/Day</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary p-lg rounded-xl text-on-primary">
            <h4 className="font-headline-md text-headline-md mb-sm">AI Trip Assistant</h4>
            <p className="text-body-sm opacity-90 mb-md">"Looks like you're falling behind schedule. Should I push the Gion dinner by 30 mins?"</p>
            <div className="flex gap-sm">
              <button className="flex-1 py-sm bg-white text-primary font-bold rounded-lg text-body-sm">Yes, Push</button>
              <button className="flex-1 py-sm border border-white/30 font-bold rounded-lg text-body-sm">Keep It</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Itinerary;
