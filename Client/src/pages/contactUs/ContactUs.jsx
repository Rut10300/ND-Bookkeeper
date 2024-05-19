import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function ContactUs() {
  return (
    <>
     <h1>Contact Us</h1>
     <NavLink to={`/home`} >Home page</NavLink>
    </>
  );

}


export default ContactUs;