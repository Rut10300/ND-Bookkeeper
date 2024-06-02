import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"
import Header from "./C_Header.jsx"
import Footer from './Footer.jsx'
import { set } from 'mongoose';

export default function HomeLayout({ isCustomerLogin = false }) {
    function funcGetUserData() {
      const storedData = localStorage.getItem('currentUserData');
      if (storedData) {
        return JSON.parse(storedData); // Parse JSON string to object
      } else {
        return null; // Handle no data case
      }
    }
    function funcSetUserData(newUserData = { type: 'customer', id: 0 }) {
      console.log(newUserData);
      localStorage.setItem('currentUserData', JSON.stringify(newUserData));
    }
  
    const context = {
      userType: funcGetUserData(), // This will get the user data object (potentially null)
      getUserData: funcGetUserData,  // Pass the function itself
      funcSetUserData, // Optional: Pass funcSetUserData as well
    };
  
    return (
      <>
        <Header isCustomerLogin={isCustomerLogin} />
        <main>
          <Outlet context={context} />
        </main>
        <Footer />
      </>
    );
  }