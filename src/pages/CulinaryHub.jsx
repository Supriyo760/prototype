import React from 'react';

const CulinaryHub = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
        <div>
          <div className="flex items-center gap-sm mb-xs">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
            <span className="text-label-md font-bold text-secondary uppercase tracking-wider">AI Culinary Discovery</span>
          </div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface">Taste Kyoto</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Personalized dining recommendations based on your dietary profile.</p>
        </div>
        <div className="flex gap-sm">
          <div className="bg-white px-md py-sm rounded-xl shadow-sm border border-outline-variant flex items-center gap-md">
            <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">nutrition</span>
            </div>
            <div>
              <p className="text-label-md text-on-surface-variant">Dietary Profile</p>
              <p className="text-body-md font-bold">Gluten-Free • Low Spice</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        <div className="md:col-span-8 space-y-lg">
          <div className="relative rounded-3xl overflow-hidden h-[400px] group cursor-pointer border border-outline-variant">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBit4jaBOL_emNnSUgGXrI2YeaKNRuBluaCyIctPS_dj0aJH4HN2atNkuZDXreURwrhg85QVxoWTSEVD0j26vOUGMoPNesZnuyhnpWxTVIRItAarG1AVLJba1sf0lfF4FiQu8AqPGciVvBem-Gn0CCA63gWtTqpHMnZp9BWh1uTIFe63GDBjJrhEABNdjui9RZPnPae8pEFrjmLV9BtCMZw_bUfLjp9EHVgvuJdUeY5k6Nac3kRgY80vYLD-VWneWOEaRDXQSMdn-o" alt="Kaiseki" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-xl left-xl right-xl">
              <div className="flex items-center gap-sm mb-sm">
                <span className="bg-secondary text-on-secondary px-sm py-1 rounded-full text-label-md font-bold">98% Taste Match</span>
                <span className="bg-primary text-on-primary px-sm py-1 rounded-full text-label-md font-bold flex items-center gap-xs">
                  <span className="material-symbols-outlined text-sm">verified</span> Verified Safe
                </span>
              </div>
              <h3 className="text-white text-headline-xl font-headline-xl mb-sm">Traditional Kaiseki Experience</h3>
              <p className="text-white/80 text-body-lg max-w-2xl mb-md">Multi-course dining that celebrates seasonal ingredients. AI confirmed all 12 courses are prepared in a gluten-free facility.</p>
              <div className="flex gap-md">
                <button className="px-lg py-md bg-secondary text-on-secondary font-bold rounded-2xl shadow-lg hover:shadow-secondary/20 transition-all active:scale-95">Book Experience</button>
                <button className="px-lg py-md bg-white/10 backdrop-blur text-white border border-white/30 font-bold rounded-2xl">View Menu</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg pt-md">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-md rounded-2xl shadow-sm border border-outline-variant flex gap-md hover:shadow-md transition-all cursor-pointer">
                <img className="w-24 h-24 rounded-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5FMQVxbwnNX3jWX9NZjQ_v6AzC0_wt6ZxM2Oiqy-8VZyKBcYZdp0A28KZ6cUGdjB2cpmqF8Q26gfZXpTou1QRRAkDGmncrbv8R1N_9W8RYy0ceMo1iH9ILmaaRY0-mMJrZLJv_wvjSAdUe0ZAkS-uO_76sQiO9x0I4fblAP0jgVxp5LTvzgMseJvjc6nLrVNj1WczJ1MeoV8Drrmg4dQA3doDoPZ6Mh9QWj-BkM7AJCBUjf2emYZH1BmKVaW7jsZ3rFya_gUvx7k" alt="Ramen" />
                <div>
                  <h4 className="font-bold text-body-lg">Zen Ramen House</h4>
                  <p className="text-body-sm text-on-surface-variant mb-sm">Best for: Gluten-free Soba</p>
                  <div className="flex items-center gap-md">
                    <span className="flex items-center gap-xs text-label-md text-secondary font-bold">
                      <span className="material-symbols-outlined text-sm">star</span> 4.9
                    </span>
                    <span className="text-label-md text-primary font-bold">$$ • 0.4km</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="md:col-span-4 space-y-lg">
          <div className="bg-white p-lg rounded-3xl shadow-sm border border-outline-variant">
            <h4 className="font-headline-md text-headline-md mb-md">Your Taste Profile</h4>
            <div className="space-y-lg">
              <div>
                <div className="flex justify-between text-body-sm mb-xs">
                  <span>Traditional Japanese</span>
                  <span className="font-bold text-secondary">92%</span>
                </div>
                <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="w-[92%] h-full bg-secondary"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-body-sm mb-xs">
                  <span>Street Food</span>
                  <span className="font-bold text-primary">65%</span>
                </div>
                <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="w-[65%] h-full bg-primary"></div>
                </div>
              </div>
            </div>
            <button className="w-full mt-xl py-md border border-outline-variant font-bold rounded-2xl hover:bg-surface-container-low transition-colors">Refine Preferences</button>
          </div>

          <div className="bg-primary/5 p-lg rounded-3xl border border-primary/20 flex flex-col items-center text-center gap-md">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-headline-xl">language_japanese_kana</span>
            </div>
            <div>
              <h4 className="font-bold text-body-lg">Ordering Assistant</h4>
              <p className="text-body-sm text-on-surface-variant">Tap to show "I am allergic to gluten" in Japanese to your waiter.</p>
            </div>
            <button className="w-full py-md bg-primary text-on-primary font-bold rounded-2xl shadow-lg active:scale-95 transition-transform">Translate Now</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CulinaryHub;
