import React from 'react';
import TopAppBar from './TopAppBar';
import SideNavBar from './SideNavBar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopAppBar />
      <div className="flex flex-1 pt-16">
        <SideNavBar />
        <main className="flex-1 md:ml-64 p-lg min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
