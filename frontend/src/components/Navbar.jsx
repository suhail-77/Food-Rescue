import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-white font-semibold underline underline-offset-4"
      : "text-sky-100 hover:text-white transition";

  return (
    <nav className="bg-sky-600 text-white px-6 py-3.5 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <Link to="/" className="text-lg font-bold tracking-tight">
        Hyperlocal Food Rescue
      </Link>
      <div className="flex gap-6 text-sm items-center">
        <NavLink to="/dashboard" className={navLinkStyle}>Dashboard</NavLink>
        <NavLink to="/donations" className={navLinkStyle}>Donations</NavLink>
        <NavLink to="/pickups" className={navLinkStyle}>Pickups</NavLink>
        <NavLink to="/analytics" className={navLinkStyle}>Analytics</NavLink>
        <NavLink to="/settings" className={navLinkStyle}>Settings</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
