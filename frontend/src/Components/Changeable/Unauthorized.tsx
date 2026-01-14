import React from 'react';
import { Link } from 'react-router-dom';
import './Error.css';

export default function Unauthorized() {
  return (
    <div className="container mt-5 d-flex flex-column align-items-center" id="unauthorized-page">
          <div className='error-name'>
            <span>401</span>
          </div>
          <h2>Unauthorized access</h2>
          <p>You do not have access to this page.</p>
          <Link className="btn btn-primary" to="/">Come back to main site.</Link>
        </div>
  );
}