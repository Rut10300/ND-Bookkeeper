import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import SingleFile from './SingleFile.jsx';

function GeneralFiles() {
  const [generalFiles, setGeneralFiles] = useState([]);

  // Fetch general files on component mount (using useEffect)
  useEffect(() => {
    const fetchGeneralFiles = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/files/general_files`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.status === 200) {
          setGeneralFiles(await response.json());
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
      <h2>טפסים כליים</h2>
      {generalFiles.map((file) => (
        <SingleFile key={file.id} file={file} /> // Add unique key for better performance
      ))}

    </>
  );
}

export default GeneralFiles;
