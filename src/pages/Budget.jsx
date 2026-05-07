import React from 'react';

const Budget = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-lg">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
        <div>
          <div className="flex items-center gap-sm mb-xs">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            <span className="text-label-md font-bold text-primary uppercase tracking-wider">Group Budget: EuroSummer</span>
          </div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface">Financial Oversight</h2>
        </div>
        <div className="flex bg-surface-container-high p-1 rounded-2xl shadow-inner shrink-0">
          <button className="px-lg py-sm rounded-xl bg-white shadow-sm font-bold text-body-sm text-primary">USD ($)</button>
          <button className="px-lg py-sm rounded-xl text-on-surface-variant font-bold text-body-sm hover:bg-white/50 transition-all">EUR (€)</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        <div className="md:col-span-8 space-y-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
            <div className="bg-white p-lg rounded-3xl border border-outline-variant shadow-sm flex flex-col gap-xs">
              <p className="text-label-md text-on-surface-variant font-medium uppercase">Total Spent</p>
              <h3 className="text-headline-xl font-headline-xl">$12,450.00</h3>
              <p className="text-[10px] text-error font-bold mt-sm flex items-center gap-xs">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> 12% over projection
              </p>
            </div>
            <div className="bg-white p-lg rounded-3xl border border-outline-variant shadow-sm flex flex-col gap-xs">
              <p className="text-label-md text-on-surface-variant font-medium uppercase">Group Balance</p>
              <h3 className="text-headline-xl font-headline-xl">$4,200.00</h3>
              <p className="text-[10px] text-primary font-bold mt-sm flex items-center gap-xs">
                <span className="material-symbols-outlined text-[14px]">account_balance_wallet</span> Ready for split
              </p>
            </div>
            <div className="bg-white p-lg rounded-3xl border border-outline-variant shadow-sm flex flex-col gap-xs">
              <p className="text-label-md text-on-surface-variant font-medium uppercase">AI Optimization</p>
              <h3 className="text-headline-xl font-headline-xl text-primary">Saved $240</h3>
              <p className="text-[10px] text-on-surface-variant font-bold mt-sm">via Dynamic Group Booking</p>
            </div>
          </div>

          <div className="bg-white p-xl rounded-[2.5rem] border border-outline-variant shadow-sm">
            <div className="flex justify-between items-center mb-xl">
              <h4 className="font-headline-md text-headline-md">Spend Breakdown</h4>
              <select className="bg-surface-container-low border-none rounded-xl px-md py-sm text-body-sm font-bold">
                <option>All Categories</option>
                <option>Food</option>
                <option>Travel</option>
              </select>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-xl">
              <div className="relative w-48 h-48 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#eef0ff" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#00685f" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="62.8" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#855300" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="188.4" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-headline-md font-bold">$12k</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Total</p>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-md w-full">
                {[
                  { label: 'Accommodation', amount: '$6,200', color: 'bg-primary' },
                  { label: 'Transport', amount: '$3,150', color: 'bg-secondary' },
                  { label: 'Dining', amount: '$2,100', color: 'bg-tertiary' },
                  { label: 'Activities', amount: '$1,000', color: 'bg-outline' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-md p-md bg-surface-container-low rounded-2xl">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <div className="flex-1">
                      <p className="text-body-sm font-medium">{item.label}</p>
                      <p className="text-body-md font-bold">{item.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="md:col-span-4 space-y-lg">
          <div className="bg-white p-lg rounded-[2rem] border border-outline-variant shadow-sm">
            <h4 className="font-headline-md text-headline-md mb-md">Individual Balances</h4>
            <div className="space-y-md">
              {[
                { name: 'Arjun', balance: '+$420', status: 'You are owed', color: 'text-primary' },
                { name: 'Maya', balance: '-$150', status: 'Owes group', color: 'text-error' },
                { name: 'Priya', balance: '+$120', status: 'Owed by group', color: 'text-primary' },
              ].map(person => (
                <div key={person.name} className="flex items-center gap-md p-md hover:bg-surface-container-low rounded-2xl transition-all cursor-pointer border border-transparent hover:border-outline-variant group">
                  <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTGYeWAteCKeKcZPA_TQmPC5pxR-MBlxssNjWvBqE25KiJueH2s9f54pRntduIIaaFLr52iImRLPBi21VLDqS18g8xoriovsgfZL7aEH_2MqVB7IjPMeMyz8geb-4YQGa9mhUwYSXZcvX9AKhr2Dz7eHd5eg9z01EKjDCiEZt0IwH_ztdgJtGZCqqhG5E1Yuu-EVvLI8gZZ7e16GmlAJF8e8-mrhAkUnDL6BXFSYyZcEwjFBbmf0SupsYSWt-Kl8BNftW9YYpUqO0" alt={person.name} />
                  <div className="flex-1">
                    <h5 className="font-bold text-body-md">{person.name}</h5>
                    <p className="text-[10px] text-on-surface-variant font-bold uppercase">{person.status}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-body-md ${person.color}`}>{person.balance}</p>
                    <button className="text-[10px] font-bold text-primary hover:underline uppercase opacity-0 group-hover:opacity-100 transition-opacity">Settle</button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-lg py-md bg-primary text-on-primary font-bold rounded-2xl shadow-lg active:scale-95 transition-all">Settle Group Balances</button>
          </div>

          <div className="bg-secondary-container/10 p-lg rounded-[2rem] border border-secondary-container/30">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              <h4 className="font-headline-md text-headline-md text-on-secondary-container">AI Insight</h4>
            </div>
            <p className="text-body-sm text-on-secondary-container opacity-90 italic leading-relaxed mb-md">"Dining costs in Kyoto are 15% higher than estimated. Consider using group coupons for Gion district."</p>
            <button className="text-secondary font-bold text-label-md flex items-center gap-xs hover:underline">View Available Coupons <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Budget;
