import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-primary text-white text-center py-2">
      <h1><Link className="navbar-brand" to="/">Cars Web Application</Link></h1>
      <p>Your trusted database for stored cars</p>
    </header>
  );
};