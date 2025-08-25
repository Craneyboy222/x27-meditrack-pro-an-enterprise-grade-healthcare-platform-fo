import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation" className="bg-gray-100 w-64 h-screen p-4">
      <ul>
        <li><a href="#dashboard" className="block py-2 px-4 hover:bg-gray-200">Dashboard</a></li>
        <li><a href="#patients" className="block py-2 px-4 hover:bg-gray-200">Patients</a></li>
        <li><a href="#appointments" className="block py-2 px-4 hover:bg-gray-200">Appointments</a></li>
        <li><a href="#billing" className="block py-2 px-4 hover:bg-gray-200">Billing</a></li>
        <li><a href="#settings" className="block py-2 px-4 hover:bg-gray-200">Settings</a></li>
      </ul>
    </nav>
  );
};

export default Navigation;