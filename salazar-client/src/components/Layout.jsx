import { Outlet } from 'react-router-dom'; 
import NavBar from './NavBar'; 
import Footer from './Footer';
import '../styles/minimal-aesthetic.css';

const Layout = () => { 
  return ( 
    <div className="min-h-screen flex flex-col bg-white text-gray-900"> 
      <NavBar /> 
      <main className="flex-1"> 
        <Outlet /> 
      </main> 
      <Footer />
    </div> 
  ); 
}; 

export default Layout;