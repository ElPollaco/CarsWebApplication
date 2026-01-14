import React from 'react';
import { Link } from 'react-router-dom';
import './Error.css';

export default function NotFound() {
  return (
    <div className="container mt-5 d-flex flex-column align-items-center" id="not-found-page">
      <div className='error-name'>
        <span>404</span>
      </div>
      <h2>Page not found</h2>
      <p>Looks like such page does not exit.</p>
      <Link className="btn btn-primary" to="/">Come back to main site.</Link>
    </div>
  );
}