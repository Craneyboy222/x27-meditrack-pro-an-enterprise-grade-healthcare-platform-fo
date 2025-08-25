import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [activePath, setActivePath] = useState(window.location.pathname);

  return (
    <nav className="bg-white shadow-lg">
      <ul className="flex space-x-4 p-4">
        {items.map((item) => (
          <li key={item.path} className="flex items-center">
            <Link
              to={item.path}
              className={classNames(
                'px-3 py-2 rounded-md text-sm font-medium',
                activePath === item.path ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200'
              )}
              onClick={() => setActivePath(item.path)}
              aria-label={item.label}
            >
              {item.icon && <span className="mr-2">{item.icon}</span>}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;