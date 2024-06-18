import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import SingleFile from './SingleFile.jsx';
import { pdfjs } from 'react-pdf';
import html2canvas from 'html2canvas';
const theme = {
  global: {
    font: {
      family: 'Arial',
      size: '18px',
      height: '20px',
    },
  },
};
function UnsignedFiles() {
  const [unsignedFiles, setUnsignedFiles] = useState([]);
  const generalFuncAndTools = useOutletContext();
  const userData = generalFuncAndTools.getUserData();
  // Fetch general files on component mount (using useEffect)
  console.log(userData.id);
  useEffect(() => {
    const fetchUnsignedFiles = async () => {
      try {
        debugger;
        console.log(`http://localhost:8080/api/sended_files/WHERE_to_id=${userData.id}`);
        const response = await fetch(`http://localhost:8080/api/sended_files/WHERE_to_id=${userData.id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
    
        if (response.status === 200) {

          setUnsignedFiles(await response.json());
        } else {
          console.error('Error fetching general files:', response.statusText); // Handle API errors more gracefully
        }
      } catch (error) {
        console.error('Error fetching general files:', error);
      }
    };

    fetchUnsignedFiles();
  }, []); // Empty dependency array ensures fetching occurs only once on mount]
  return (
    <>
     {/* <Grommet theme={theme}>
      <Box align="center" justify="center" pad="large">
        <CanvasDraw
          canvasWidth={600}
          canvasHeight={400}
          brushRadius={4}
          lazyRadius={0}
        />
      </Box>
    </Grommet> */}
      <h2>טפסים לחתימה</h2>
      {unsignedFiles.map((file) => (
        <div>
          <h4>{file.from_id}</h4>
          <h5>{file.message}</h5>
          <SingleFile key={file.id} file={file} /> 
        </div>
      ))}
    </>
  );
}

export default UnsignedFiles;
