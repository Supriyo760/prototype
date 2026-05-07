import React from 'react';

const TravelMatch = () => {
  const matches = [
    {
      name: "Meera Iyer",
      age: 28,
      location: "Bengaluru, India",
      role: "Solo Backpacker • Digital Nomad",
      trust: 98,
      match: 94,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtP29Z19C6_vR_6C-mXhN6Z9J7P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9P6Z9"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-xl">
        <h2 className="font-headline-xl text-headline-xl text-on-surface">Find Your SahYatri</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">AI-curated travel companions based on personality and safety.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-lg">
        <aside className="lg:w-80 space-y-lg">
          <div className="bg-white p-lg rounded-xl shadow-sm border border-outline-variant">
            <h4 className="font-headline-md text-headline-md mb-md">Smart Filters</h4>
            <div className="space-y-md">
              <div>
                <label className="text-label-md block mb-sm">Travel Style</label>
                <div className="flex flex-wrap gap-xs">
                  {['Budget', 'Luxury', 'Adventure', 'Cultural'].map(tag => (
                    <span key={tag} className="px-sm py-1 rounded-full bg-surface-container-high text-body-sm cursor-pointer hover:bg-primary-container transition-colors">{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-label-md block mb-sm">Trust Level (Min)</label>
                <input type="range" className="w-full accent-primary" />
                <div className="flex justify-between text-label-md text-on-surface-variant mt-xs">
                  <span>80%</span>
                  <span>90%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 space-y-lg">
          <div className="bg-white p-lg rounded-xl shadow-sm border border-outline-variant flex items-center justify-between">
            <p className="font-body-md text-on-surface-variant">Showing <span className="font-bold text-on-surface">12 matching travelers</span> for your Kyoto trip.</p>
            <div className="flex gap-sm">
              <span className="material-symbols-outlined p-xs rounded-lg bg-surface-container-high text-primary cursor-pointer">grid_view</span>
              <span className="material-symbols-outlined p-xs rounded-lg text-on-surface-variant cursor-pointer">list</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-outline-variant overflow-hidden group hover:shadow-md transition-all">
                <div className="relative h-48">
                  <img className="w-full h-full object-cover" src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDTGYeWAteCKeKcZPA_TQmPC5pxR-MBlxssNjWvBqE25KiJueH2s9f54pRntduIIaaFLr52iImRLPBi21VLDqS18g8xoriovsgfZL7aEH_2MqVB7IjPMeMyz8geb-4YQGa9mhUwYSXZcvX9AKhr2Dz7eHd5eg9z01EKjDCiEZt0IwH_ztdgJtGZCqqhG5E1Yuu-EVvLI8gZZ7e16GmlAJF8e8-mrhAkUnDL6BXFSYyZcEwjFBbmf0SupsYSWt-Kl8BNftW9YYpUqO0`} alt="Traveler" />
                  <div className="absolute top-sm right-sm bg-white/90 backdrop-blur px-sm py-1 rounded-full flex items-center gap-xs shadow-sm">
                    <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="text-label-md font-bold text-primary">Trust: 98%</span>
                  </div>
                  <div className="absolute bottom-sm left-sm">
                    <span className="bg-secondary text-on-secondary px-sm py-1 rounded-full text-label-md font-bold">94% AI Match</span>
                  </div>
                </div>
                <div className="p-md">
                  <div className="flex justify-between items-start mb-sm">
                    <div>
                      <h5 className="font-headline-md text-headline-md">Meera Iyer, 28</h5>
                      <p className="text-body-sm text-on-surface-variant italic">Solo Backpacker • Digital Nomad</p>
                    </div>
                    <button className="material-symbols-outlined p-xs rounded-full hover:bg-surface-container-high text-error transition-colors">favorite</button>
                  </div>
                  <p className="text-body-sm text-on-surface-variant line-clamp-2 mb-md">Architecture lover traveling to Kyoto for the Zen gardens. Looking for someone to explore temple trails with.</p>
                  <div className="flex gap-sm">
                    <button className="flex-1 py-sm bg-primary text-on-primary font-bold rounded-xl hover:shadow-lg transition-all active:scale-95">Send Request</button>
                    <button className="p-sm bg-surface-container-high rounded-xl hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined">chat_bubble</span></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelMatch;
