import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthenfication } from "../../Context/AuthenficationContext";

export default function ActiveUser() {
    const { user, loading } = useAuthenfication();
    
    if (loading) {
        return <div>Loading...</div>
    }

    if (!user) {
        return <Navigate to="/unauthorized"></Navigate>
    } 

    return (
        <div className="container mt-5 d-flex flex-column align-items-center" id="active-user-page">
            <h2>Welcome, {user.displayName}!</h2>
            <p>You have successfully logged in.</p>
        </div>
    );
}