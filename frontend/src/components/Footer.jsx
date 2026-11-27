import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} Hyperlocal Food Rescue. Built with React & Zod.
    </footer>
  );
};

export default Footer;
