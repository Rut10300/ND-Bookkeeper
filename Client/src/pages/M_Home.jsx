import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function M_Home() {
    const navLinkStyle = {
        border: '2px solid black',
        display: 'inline-block',
        width: '200px',
        height: '200px',
        margin: '10px',
        textAlign: 'center',
        lineHeight: '200px',
        textDecoration: 'none',
        color: 'black'
    };

    return (
        <>
            <h1>Manager Home</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <NavLink to={`domains`} style={navLinkStyle}>
                    <div className="todos">Domains</div>
                </NavLink>
                <NavLink to={`articles`} style={navLinkStyle}>
                    <div className="posts">Articles</div>
                </NavLink>
                <NavLink to={`contactUs`} style={navLinkStyle}>
                    <div className="posts">Contact Us</div>
                </NavLink>
                <NavLink to={`links`} style={navLinkStyle}>
                    <div className="posts">Links</div>
                </NavLink>
            </div>
        </>
    );
}

export default M_Home;
