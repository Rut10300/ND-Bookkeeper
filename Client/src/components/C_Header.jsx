import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function Header({ isCustomerLogin = false }) {
    return (
        <>
            <header>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                    {isCustomerLogin&&<NavLink to={`/home`} >התנתקות</NavLink>}
                    {!isCustomerLogin && <NavLink to={'login'}>כניסת לקוחות</NavLink>}
                    <Link to={`contactUs`}><div className="posts"> צור קשר</div></Link>
                    <Link to={`domains`}><div className="todos">תחומים</div></Link>
                    <Link to={`links`}><div className="posts">קישורים שימושים</div></Link>
                    <Link to={`articles`}><div className="posts">מאמרים</div></Link>
                    {isCustomerLogin&&<Link to={`profile`}><div className="posts">פרופיל</div></Link>}
                    {isCustomerLogin && <Link to={`files`}><div>טפסים</div></Link>}
                    <Link to={`.`} > 🏠</Link>


                </div>
            </header>
        </>
    )
}
