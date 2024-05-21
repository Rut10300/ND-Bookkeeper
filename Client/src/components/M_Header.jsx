import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function M_Header() {
    return (
        <>
            <header>
                <NavLink to={`/home`} >התנתקות</NavLink><br/>
                <NavLink to={`/manager`} >דף בית מנהל</NavLink><br/>
            </header>
        </>
    )
}