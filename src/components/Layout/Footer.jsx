import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-md px-lg flex flex-col md:flex-row justify-between items-center md:ml-64 bg-surface-container-lowest dark:bg-on-background border-t border-outline-variant">
      <div className="flex flex-col md:flex-row items-center gap-md">
        <span className="font-headline-md text-headline-md text-primary">SahYatri</span>
        <span className="font-body-sm text-body-sm text-on-surface-variant">© 2024 SahYatri AI Travel. All rights reserved.</span>
      </div>
      <div className="flex gap-lg mt-md md:mt-0">
        <span className="text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
        <span className="text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
        <span className="text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer font-bold text-error">Safety Protocols</span>
        <span className="text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Contact Support</span>
      </div>
    </footer>
  );
};

export default Footer;
