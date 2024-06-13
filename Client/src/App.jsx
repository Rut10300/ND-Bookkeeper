import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import React, { useState, useRef } from 'react';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import './App.css'
import C_Home from './pages/C_Home.jsx'
import Domains from './pages/domains/Domains.jsx'
import Links from './pages/links/Links.jsx'
import ContactUs from './pages/contactUs/Contact.jsx';
import Articles from './pages/articles/Articles.jsx'
import HomeLayout from './components/HomeLayout.jsx';
import M_Home from './pages/M_Home.jsx'
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx'
import AddDetails from './pages/AddDetails.jsx';
import Files from './pages/files/Files.jsx'
import GeneralFiles from './pages/files/GeneralFiles.jsx'
import UploadFiles from './pages/files/UploadFile.jsx';
import UploadArticle from './pages/articles/UploadArticle.jsx';
import AddNewCustomer from './pages/AddNewCustomer.jsx'
import UnsignedFiles from './pages/files/UnsignedFiles.jsx';
import AddWindow from './components/AddWindow.jsx';
import Customers from './pages/files/Customers/Customers.jsx';
import Profile from './pages/profile/Profile.jsx';
import Contacted from './pages/contactUs/Contacted.jsx'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'>
          <Route index element={<Navigate to='/home' replace />} />
          <Route path='home' element={<HomeLayout />}>
            <Route index element={<C_Home />} />
            <Route path='login' element={<Login />} />
            
            <Route path='articles' element={<Articles />} />
            <Route path='domains' element={<Domains />} />
            <Route path='links' element={<Links />} />
            <Route path='contactUs' element={<ContactUs />} />
          </Route>

          <Route path='manager' element={<HomeLayout />}>
            <Route index element={<M_Home />} />
            <Route path='articles' >
            <Route index element={<Articles />} />
              <Route path='upload_article' element={<UploadArticle />} />
            </Route>
            <Route path='domains' element={<Domains />} />
            <Route path='links' >
              <Route index element={<Links />} />
              <Route path='add_link' element={<AddWindow />} />
            </Route>
            <Route path='contacted' element={<Contacted />} />
            <Route path='customers' element={<Customers />} />

            <Route path='add_new_customer' element={<AddNewCustomer />} />
            <Route path='files' >
              <Route index element={<Files />} />
              <Route path='general_files' element={<GeneralFiles />} />
              <Route path='upload_files' element={<UploadFiles />} />
              <Route path='unsigned_files' element={<UnsignedFiles />} />
            </Route>
          </Route>
          <Route path='customers/:id/home' element={<HomeLayout isCustomerLogin={true} />}>
            <Route index element={<C_Home />} />
            <Route path='articles' >
              <Route index element={<Articles />} />
              <Route path='upload_article' element={<UploadArticle />} />
            </Route>
            <Route path='domains' element={<Domains />} />
            <Route path='links' element={<Links />} />
            <Route path='contactUs' element={<ContactUs />} />
            <Route path='profile' element={<Profile />} />
            <Route path='files' >
              <Route index element={<Files />} />
              <Route path='general_files' element={<GeneralFiles />} />
              <Route path='upload_files' element={<UploadFiles />} />
              <Route path='unsigned_files' element={<UnsignedFiles />} />
            </Route>
          </Route>
          <Route path='login' element={<Login />} />
          <Route path='signup' element={<Signup />} />
          <Route path='customers/:email/addDetails' element={<AddDetails />} />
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

