import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-200 w-64 p-4">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li><a href="#profile" className="block py-2 px-4 hover:bg-gray-300">Profile</a></li>
          <li><a href="#notifications" className="block py-2 px-4 hover:bg-gray-300">Notifications</a></li>
          <li><a href="#settings" className="block py-2 px-4 hover:bg-gray-300">Settings</a></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;