import { useState,useEffect } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"
import C_header from "./C_Header.jsx"
import M_header from "./M_Header.jsx"
import Footer from './Footer.jsx'
import { set } from 'mongoose';

export default function HomeLayout({ isCustomerLogin = false }) {
  const [userData, setUserData] = useState({ type: 'customer', id: 0 }); // Manage user data state

    function getUserDataFunc() {
      const storedData = localStorage.getItem('currentUserData');
      if (storedData) {
        return JSON.parse(storedData); // Parse JSON string to object
      } else {
        return null; // Handle no data case
      }
    }
    function setUserDataFunc(newUserData = { type: 'customer', id: 0 }) {
      setUserData(newUserData);
      localStorage.setItem('currentUserData', JSON.stringify(newUserData));
    }
  
    const context = {
      userType: getUserDataFunc(), // This will get the user data object (potentially null)
      getUserData: getUserDataFunc,  // Pass the function itself
      setUserDataFunc,// Optional: Pass setUserDataFunc as well
      deleteItemFunc 
    };
    async function deleteItemFunc(url, itemId, filteredItems, setFilteredItems, allItems = null, setAllItems = null) {
      if (confirm("Are You Sure that You Want to Delete this item?")) {
        debugger;
        try {
          //delete item form server
          const response = await fetch(`http://localhost:8080/api/${url}`, {
            method: "DELETE",
            headers: {
              "Content-type": "application/json",
            },
  
          });
          debugger;
          if (!response.ok) {
            throw response.statusText;
          }
  
          //delete item from screen
          console.log(filteredItems);
          let currentItemIndex = filteredItems.findIndex((e) => e.id == itemId);
          let tempItemsArr = [...filteredItems];
          tempItemsArr.splice(currentItemIndex, 1);
          setFilteredItems(tempItemsArr);
          if (allItems && setAllItems) {
            currentItemIndex = allItems.findIndex((e) => e.id == itemId);
            tempItemsArr = [...allItems];
            tempItemsArr.splice(currentItemIndex, 1);
            setAllItems(tempItemsArr);
          }
        } catch {
          alert(`An error occurred. Please try again `);
        }
  
      }
    }
    return (
      <>
      {userData.type === "customer" && <C_header isCustomerLogin={isCustomerLogin} />}
      {userData.type === "manager" && <M_header setUserDataFunc={setUserDataFunc}/>}
        <main>
          <Outlet context={context} />
        </main>
        <Footer />
      </>
    );
  } 