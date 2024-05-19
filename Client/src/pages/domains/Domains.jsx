import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Domains() {
  return (
    <>
     <h1>Domains</h1>
     <NavLink to={`/home`} >Home page</NavLink>
    </>
  );

}


export default Domains;