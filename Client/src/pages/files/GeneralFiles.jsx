import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import SingleFile from './SingleFile.jsx';
import AddFileWindow from './AddFileWindow.jsx';
function GeneralFiles() {
  const [generalFiles, setGeneralFiles] = useState([]);
  const [isAddWindowShow, setIsAddWindowShow] = useState(false);
  const generalFuncAndTools = useOutletContext();
  const userData = generalFuncAndTools.getUserData();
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
      <h2>טפסים כלליים</h2>
      {/* <button onClick={() => setIsAddWindowShow(prevValue => !prevValue)}>הוספת טופס</button> */}
      {userData.type == 'manager' && <button onClick={()=>setIsAddWindowShow(isAddWindowShow=>!isAddWindowShow)}> + הוספת טופס</button>}
      <br/>
      {generalFiles.map((file) => (
        <>
        {userData.type=='manager'&&<button onClick={() =>
            generalFuncAndTools.deleteItemFunc(`files/${file.id}`, file.id, generalFiles, setGeneralFiles)}>🗑️</button>}
        <SingleFile key={file.id} file={file} /> 
        <br/>
        </>
      ))}
      {isAddWindowShow && (
        <AddFileWindow
          setIsAddWindowShow={setIsAddWindowShow}
          baseItem={{
            name: '',
            file: '',
            is_general: 1
          }}
          propertiesArr={['name', 'file']}
          url={`files`}
          setFilteredItems={setGeneralFiles}
          setAllItems={generalFiles}
        />
      )}
    </>
  );
}

export default GeneralFiles;
