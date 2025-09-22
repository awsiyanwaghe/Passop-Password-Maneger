import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white w-full border-t border-gray-800">
      <div className="container mx-auto px-4 py-6">
        {/* Centered copyright section */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-gray-400 text-sm mb-1">
            © {new Date().getFullYear()} passOP. All rights reserved.
          </div>
          <div className="text-gray-500 text-xs">
            Created with <span className="text-red-500">❤️</span> by Awsiyan Waghe
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;