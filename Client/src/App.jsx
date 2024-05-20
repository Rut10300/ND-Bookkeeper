import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import React, { useState, useRef } from 'react';
import './App.css'
import C_Home from './pages/customersInterface/c_home/Home.jsx'
import C_Domains from './pages/customersInterface/c_domains/Domains.jsx'
import C_Links from './pages/customersInterface/c_links/Links.jsx'
import C_ContactUs from './pages/customersInterface/c_contactUs/Contact.jsx';
import C_Articles from './pages/customersInterface/c_articles/Articles.jsx'
import C_HomeLayout from './components/C_HomeLayout.jsx';
import M_Home from './pages/managerInterface/m_home/Home.jsx'
import M_Domains from './pages/managerInterface/m_domains/Domains.jsx'
import M_Links from './pages/managerInterface/m_links/Links.jsx'
import M_ContactUs from './pages/managerInterface/m_contactUs/Contact.jsx';
import M_Articles from './pages/managerInterface/m_articles/Articles.jsx';
import M_HomeLayout from './components/M_HomeLayout.jsx';
import Login from './pages/Login.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'>
          <Route index element={<Navigate to='/home' replace />} />
          <Route path='home' element={<C_HomeLayout />}>
            <Route index element={<C_Home />} />
            <Route path='articles' element={<C_Articles />} />
            <Route path='domains' element={<C_Domains />} />
            <Route path='links' element={<C_Links />} />
            <Route path='contactUs' element={<C_ContactUs />} />
          </Route>
          <Route path='manager' element={<M_HomeLayout />}>
            <Route index element={<M_Home />} />
            <Route path='articles' element={<M_Articles />} />
            <Route path='domains' element={<M_Domains />} />
            <Route path='links' element={<M_Links />} />
            <Route path='contactUs' element={<M_ContactUs />} />
          </Route>
          <Route path='login' element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
export default App;


// function App() {


//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path='/'>
//           <Route index element={<Navigate to='/login' replace />} />
//           <Route path='users/:id/home' element={<HomeLayout />}>
//             <Route index element={<Home />} />
//             <Route path='posts'>
//               <Route index element={<Posts />} />
//               <Route path=':postId/comments' element={<Comments />} />
//             </Route>
//             <Route path='todos' element={<Todos />} />
//             <Route path='albums' >
//               <Route index element={<Albums />} />
//               <Route path=':albumId/photos' element={<Photos />} />
//             </Route>
//           </Route>
//           <Route path='login' element={<Login />} />
//           <Route path='signup'>
//             <Route index element={<Signup />} />
//             <Route path='details' element={<UserDetailsEntry />} />
//           </Route>
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   )

// }

