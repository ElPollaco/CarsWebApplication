import React from 'react';
import './MainPage.css';

export default function MainPage() {
    return (
        <div className="container mt-4 d-flex flex-column align-items-center" id="main-page">
            <h1 className="display-4">Welcome to the Car Management Application!</h1>
            <p className="lead">This is the main page where you can find information about our services.</p>
            <hr className="my-4" />
            <p>Use the navigation bar to explore the application.</p>
        </div>
    );
}