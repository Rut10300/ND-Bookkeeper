import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Links() {
  return (
    <>
     <h1>links</h1>
     <NavLink to={`/home`} >Home page</NavLink>
    </>
  );

}


export default Links;