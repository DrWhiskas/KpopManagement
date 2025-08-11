import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Music } from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();
  
  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
          <Music size={24} className="text-indigo-500" />
          <span>MusicStream Manager</span>
        </Link>
        
        <div className="hidden md:flex space-x-6">
          <NavLink to="/" label="Home" currentPath={location.pathname} />
          <NavLink to="/bands" label="Bands" currentPath={location.pathname} />
          <NavLink to="/top-songs" label="Top Songs" currentPath={location.pathname} />
        </div>
        
        <div className="md:hidden">
          {/* Mobile menu button would go here */}
        </div>
      </div>
    </nav>
  );
};

interface NavLinkProps {
  to: string;
  label: string;
  currentPath: string;
}

const NavLink: React.FC<NavLinkProps> = ({ to, label, currentPath }) => {
  const isActive = 
    (to === '/' && currentPath === '/') || 
    (to !== '/' && currentPath.startsWith(to));
  
  return (
    <Link 
      to={to} 
      className={`transition-colors duration-300 hover:text-indigo-400 ${
        isActive ? 'text-indigo-500 font-semibold' : 'text-gray-300'
      }`}
    >
      {label}
    </Link>
  );
};

export default Navigation;