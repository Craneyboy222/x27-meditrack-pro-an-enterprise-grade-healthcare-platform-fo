import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">MediTrack Pro</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><a href="#dashboard" className="hover:underline">Dashboard</a></li>
          <li><a href="#appointments" className="hover:underline">Appointments</a></li>
          <li><a href="#messages" className="hover:underline">Messages</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;