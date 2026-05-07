import React from 'react';
import { Link } from 'react-router-dom';

const TopAppBar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-lg h-16 bg-surface dark:bg-surface-dim shadow-sm">
      <div className="flex items-center gap-md">
        <Link to="/" className="font-headline-lg text-headline-lg font-bold text-primary dark:text-primary-fixed">SahYatri</Link>
        <div className="hidden md:flex ml-xl gap-lg">
          <nav className="flex gap-md">
            <Link to="/" className="text-on-surface-variant font-medium hover:bg-surface-container-high transition-colors duration-200 px-sm py-xs rounded-lg cursor-pointer">Dashboard</Link>
            <Link to="/itinerary" className="text-on-surface-variant font-medium hover:bg-surface-container-high transition-colors duration-200 px-sm py-xs rounded-lg cursor-pointer">Itinerary</Link>
            <Link to="/match" className="text-on-surface-variant font-medium hover:bg-surface-container-high transition-colors duration-200 px-sm py-xs rounded-lg cursor-pointer">Travel Match</Link>
          </nav>
        </div>
      </div>
      <div className="flex items-center gap-md">
        <div className="flex items-center bg-surface-container-high rounded-full px-md py-xs">
          <span className="material-symbols-outlined text-outline">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-body-sm px-xs outline-none" placeholder="Search..." type="text"/>
        </div>
        <Link to="/safety" className="material-symbols-outlined text-primary cursor-pointer">medical_services</Link>
        <span className="material-symbols-outlined text-primary cursor-pointer">notifications</span>
        <span className="material-symbols-outlined text-primary cursor-pointer">settings</span>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-primary-container">
          <img alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnsM2kd2_faeJxBZJMrcAS04-RJjPcTbiyvXjdQ3q_WIU2u9tpd-WcgsyK3WMTE209yoLIAcM87iF4KlaErjwfC-YsqkIk6fQZC1npAmExFTO5Mbd2_oKFxPM3oNFplQol27akmoekBbglcRgc0-344zl0Q83EQj4qB2G0BxnNFFCoXwr1B8QWqKlDwcKPWihBhhXeQqZ4hP-4zpmN6d4ak5wiVVdBa1WOC9ZzZOMg5wxUKsjOun4LEI_lJhZOd5xelKHInrkaijs"/>
        </div>
      </div>
    </header>
  );
};

export default TopAppBar;
