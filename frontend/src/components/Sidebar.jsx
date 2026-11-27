import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const getLinkClasses = ({ isActive }) =>
    `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-700 hover:bg-gray-200/60"
    }`;

  return (
    <aside className="w-56 bg-gray-100 border-r border-gray-200 p-4 flex flex-col min-h-screen">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-2">
        Main Menu
      </h2>
      <nav className="flex flex-col gap-1">
        <NavLink to="/dashboard" className={getLinkClasses}>Dashboard</NavLink>
        <NavLink to="/donations" className={getLinkClasses}>Donations</NavLink>
        <NavLink to="/pickups" className={getLinkClasses}>Pickups</NavLink>
        <NavLink to="/analytics" className={getLinkClasses}>Analytics</NavLink>
        <NavLink to="/settings" className={getLinkClasses}>Settings</NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
