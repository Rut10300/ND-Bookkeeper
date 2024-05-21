import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function M_Home() {
    return (
        <>
            <h1>ManagerHome Home</h1>
            <Link to={`domains`}><div className="todos">domains</div></Link>
            <Link to={`articles`}><div className="posts">Articles</div></Link>
            <Link to={`contactUs`}><div className="posts">Contact Us</div></Link>
            <Link to={`links`}><div className="posts">link</div></Link>
        </>
    );

}


export default M_Home;