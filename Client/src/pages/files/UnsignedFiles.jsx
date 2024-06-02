import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';

import { pdfjs } from 'react-pdf';
import html2canvas from 'html2canvas';

function UnsignedFiles() {
  const [ggggFiles, setGgggFiles] = useState([]);
  const generalFuncAndTools = useOutletContext();
  const userData = generalFuncAndTools.funcGetUserData();
  // Fetch general files on component mount (using useEffect)
  console.log(userData.id);
  useEffect(() => {
    const fetchGeneralFiles = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/sended_files/ol`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (response.status === 200) {
          
          setGgggFiles(await response.json());
        } else {
          console.error('Error fetching general files:', response.statusText); // Handle API errors more gracefully
        }
      } catch (error) {
        console.error('Error fetching general files:', error);
      }
    };

    fetchGeneralFiles();
  }, []); // Empty dependency array ensures fetching occurs only once on mount
  return (
    <>
      <>
      <h2>טפסים לחתימה</h2>
      {ggggFiles.map((file) => (
        <h4>{file.message}</h4> // Add unique key for better performance
      ))}

    </>

    </>
  );
}

export default UnsignedFiles;
