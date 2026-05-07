import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const SideNavBar = () => {
  const location = useLocation();
  
  const navItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/' },
    { label: 'Itinerary', icon: 'event_note', path: '/itinerary' },
    { label: 'Travel Match', icon: 'diversity_3', path: '/match' },
    { label: 'Culinary Hub', icon: 'restaurant', path: '/culinary' },
    { label: 'Safety Vault', icon: 'health_and_safety', path: '/safety' },
    { label: 'Hidden Gems', icon: 'diamond', path: '/gems' },
    { label: 'Budget', icon: 'payments', path: '/budget' },
  ];

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 flex flex-col p-md gap-base bg-surface-container-low dark:bg-inverse-surface border-r border-outline-variant hidden md:flex">
      <div className="mb-lg px-xs">
        <h2 className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">SahYatri AI</h2>
        <p className="font-label-md text-label-md text-on-surface-variant">Your Travel Partner</p>
      </div>
      <div className="space-y-base flex-grow">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-md px-sm py-md rounded-lg transition-all cursor-pointer scale-95 active:scale-100 duration-200 ${
              location.pathname === item.path
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high dark:hover:bg-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-label-md text-label-md">{item.label}</span>
          </Link>
        ))}
      </div>
      <Link to="/onboarding" className="w-full bg-primary text-center text-on-primary py-md rounded-xl font-bold mb-lg transition-transform active:scale-95 block">
        New Trip
      </Link>
      <div className="border-t border-outline-variant pt-md space-y-base">
        <div className="flex items-center gap-md px-sm py-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">help</span>
          <span className="font-label-md text-label-md">Help Center</span>
        </div>
        <div className="flex items-center gap-md px-sm py-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-label-md text-label-md">Sign Out</span>
        </div>
      </div>
    </aside>
  );
};

export default SideNavBar;
