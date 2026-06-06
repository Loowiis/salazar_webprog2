import { NavLink } from 'react-router-dom';
import logo from '../assets/shai.png';
import '../styles/minimal-aesthetic.css';

const NavBar = () => { 
  return ( 
    <header className="fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200"> 
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"> 
        
        <NavLink to="/" className="flex items-center gap-3 group"> 
          <img 
            src={logo} 
            alt="Logo" 
            className="h-10 w-10 rounded-full transition-transform duration-300 group-hover:scale-110" 
          /> 
        </NavLink> 

        <nav className="hidden items-center gap-8 md:flex"> 
          <NavLink 
            to="/" 
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300"
          > 
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300"
          > 
            About
          </NavLink>
          <NavLink 
            to="/articles" 
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300"
          > 
            Articles
          </NavLink>
        </nav> 

        <div className="flex items-center gap-3"> 
          <NavLink 
            to="/auth/signin" 
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-300" 
          > 
            Sign In
          </NavLink> 
          <NavLink 
            to="/auth/signup" 
            className="btn-elegant px-6 py-2 text-sm font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all duration-300" 
          > 
            Sign Up
          </NavLink> 
        </div> 

      </div> 
    </header> 
  ); 
}; 

export default NavBar;