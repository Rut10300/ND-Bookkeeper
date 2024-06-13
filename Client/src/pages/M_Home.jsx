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
            <h1>דף הבית - מנהל</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <NavLink to={`domains`} style={navLinkStyle}>
                    <div className="todos">תחומים</div>
                </NavLink>
                <NavLink to={`articles`} style={navLinkStyle}>
                    <div className="posts">מאמרים</div>
                </NavLink>
                <NavLink to={`contacted`} style={navLinkStyle}>
                    <div className="posts">יצרו קשר</div>
                </NavLink>
                <NavLink to={`links`} style={navLinkStyle}>
                    <div className="posts">קישורים</div>
                </NavLink>
                <NavLink to={`files`} style={navLinkStyle}>
                    <div className="posts">טפסים</div>
                </NavLink>
                <NavLink to={`add_new_customer`} style={navLinkStyle}>
                    <div className="posts">לקוח חדש</div>
                </NavLink>
                <NavLink to={`customers`} style={navLinkStyle}>
                    <div className="posts">ניהול לקוחות</div>
                </NavLink>
            </div>
        </>
    );
}

export default M_Home;
