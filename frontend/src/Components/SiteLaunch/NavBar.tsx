import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuthenfication } from '../../Context/AuthenficationContext';
import './NavBar.css';

export default function NavBar() {
  const { user, logout } = useAuthenfication();
  const navigate = useNavigate();

  const handleLogout = async () => {
    logout();
    setTimeout(() => {
      navigate('/');
    }, 0);
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
      </button>
      <div className="container-fluid collapse navbar-collapse" id="navbarNav">
        <Link className="nav-link" to="/"><h4 className="navbar-brand">Car Management</h4></Link>
        <ul className='navbar-nav mr-auto mt-2 mt-lg-1' id="navbarLoginRegister">
          {user ? (
            <>
              <li className='nav-item'>
                <Link className='nav-link' to="/cars">Cars List</Link>
              </li>
              <li className='nav-item'>
                <Link className='nav-link' to="/edit">Edit Car</Link>
              </li>
              <li className="nav-item">
                <button className='nav-link btn btn-link' onClick={handleLogout}>Log Out</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link className='nav-link' to="/register">Sign In</Link>
              </li>
              <li className="nav-item">
                <Link className='nav-link' to="/login">Log In</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};