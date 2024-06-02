import React, { useState, useRef } from 'react';
import { Link, NavLink, useParams, Outlet } from 'react-router-dom';
import { Document, Page } from '@react-pdf/renderer';

function Files() {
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
            <NavLink to={`general_files`} style={navLinkStyle}>
                קבצים כללים
            </NavLink>
            <NavLink to={`upload_files`} style={navLinkStyle}>
                העלאת קבצים
            </NavLink>
            <NavLink to={`unsigned_files`} style={navLinkStyle}>
                 קבצים לחתימה
            </NavLink>
            <Outlet />
        </>
    );
}

export default Files;
