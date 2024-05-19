import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <h1>Home</h1>
            <Link to={`domains`}><div className="todos">domains</div></Link>
            <Link to={`Articles`}><div className="posts">Articles</div></Link>
        </>
    );

}


export default Home;