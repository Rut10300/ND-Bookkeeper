import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function HomeLayout() {
    return (
        <>
            <main>
                <Outlet />
            </main>
        </>
    )
}
