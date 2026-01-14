import React from 'react';
import './App.css';
import { Outlet } from 'react-router-dom';
import { AuthenficationProvider } from './Context/AuthenficationContext';
import Header from './Components/SiteLaunch/Header';
import NavBar from './Components/SiteLaunch/NavBar';
import Footer from './Components/SiteLaunch/Footer';


function App() {
  return (
    <AuthenficationProvider>
      <div className="d-flex flex-column min-vh-100" id="app-container">
        <Header />
        <NavBar />
        <main className='flex-fill'>
          <Outlet />
        </main>
        <Footer />
      </div> 
    </AuthenficationProvider>
  );
}

export default App;