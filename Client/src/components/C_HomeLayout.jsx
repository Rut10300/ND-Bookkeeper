import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"
import  Header from "./C_Header.jsx"
import Footer from './Footer.jsx'

//import {Footer} from "../../components/Footer.jsx"
export default function C_HomeLayout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
