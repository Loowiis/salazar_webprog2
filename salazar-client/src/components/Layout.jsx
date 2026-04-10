import { Outlet } from 'react-router-dom'; 

import NavBar from './NavBar'; 
import Footer from './Footer';

 

const Layout = () => { 

  return ( 

    <div className="min-h-screen flex flex-col bg-zinc-100 text-zinc-900"> 

      <NavBar /> 

      <main className="flex-1 pb-16 pt-20"> 

        <Outlet /> 

      </main> 

      <Footer />

    </div> 

  ); 

}; 

 

export default Layout; 