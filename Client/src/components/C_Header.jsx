import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function Header({ isCustomerLogin = false }) {
    return (
        <>
            <header>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                    <Link to={`domains`}><div className="todos">domains</div></Link>
                    <Link to={`articles`}><div className="posts">Articles</div></Link>
                    <Link to={`contactUs`}><div className="posts">Contact Us</div></Link>
                    <Link to={`links`}><div className="posts">link</div></Link>
                    {isCustomerLogin && <Link to={`files`}><div>files</div></Link>}
                    {!isCustomerLogin && <NavLink to={'/login'}>כניסת לקוחות</NavLink>}
                    <NavLink to={`/home`} >Home page</NavLink>
                    <NavLink to={`/manager`} >manager</NavLink>
                </div>
            </header>
        </>
    )
}
