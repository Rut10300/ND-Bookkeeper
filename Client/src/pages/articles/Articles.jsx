import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Articles() {
  return (
    <>
     <h1>Articles</h1>
     <NavLink to={`/home`} >Home page</NavLink>
    </>
  );

}


export default Articles;