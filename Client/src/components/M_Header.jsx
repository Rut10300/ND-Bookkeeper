import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function M_Header({setUserDataFunc}) {
    return (
        <>
            <header style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                    <NavLink to={`/home`} onClick={()=>setUserDataFunc()}>התנתקות</NavLink>
                    <NavLink to={`/manager`} >דף הבית של המנהל</NavLink>
                </div>
            </header>
        </>
    )
}
