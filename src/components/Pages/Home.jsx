import React from 'react';
import { Navigate } from 'react-router';

const Home = () => {
    return (
        <div>
            <h1> <Navigate to="/category/1"></Navigate> </h1>
        </div>
    );
};

export default Home;