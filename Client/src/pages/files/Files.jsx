import React, { useState, useRef } from 'react';
import { Link,NavLink, useParams } from 'react-router-dom';
import { Document, Page } from '@react-pdf/renderer';

function Files() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const [isAfterUploadFile, setIsAfterUploadFile] = useState(false);
  const { id } = useParams();
  const pdfRef = useRef(null);

  async function uploadHandleSubmit() {
    setIsAfterUploadFile(true);
    const fileData = new FormData();
    fileData.append('file', selectedFile);
    const file = {
      name: selectedFile.name,
      from_id: id,
      selectedFile
    };
    try {
      console.log(file);
      const response = await fetch(`http://localhost:8080/api/files`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify(file)

      });
      const insertId = await response.json();
      if (response.status == 500) {
        alert("Invalid email or password");
      }
      if (response.status == 200) {
        console.log(insertId);
        navigate(`/customers/${insertId}/home`);
      }
    }
    catch {
      alert("An error occurred!. Please try again ")
    }
  }
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file.type !== 'application/pdf') {
      alert('Please select a PDF file');
      return;
    }
    setSelectedFile(file);
  };

  const openFileInNewTab = async () => {
    if (!selectedFile) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setFileContent(new Uint8Array(e.target.result));
    };
    reader.readAsArrayBuffer(selectedFile);
  };

  const displayPDFContent = () => {
    if (fileContent) {
      const blob = new Blob([fileContent], { type: 'application/pdf' });
      const blobURL = URL.createObjectURL(blob);
      window.open(blobURL, '_blank');
      return (
        <div>
          <p>File uploaded successfully.</p>
        </div>
      );
    } else {
      return <p>No PDF file selected or uploaded yet.</p>;
    }
  };

  return (
  <>
    <Link to={`general_files`} >קבצים כללים</Link>
    </>
  );
}
    // <div>
    //   <input type="file" accept="application/pdf" onChange={handleFileChange} />
    //   <button onClick={() => uploadHandleSubmit()
    //   }>Upload</button>
    //   {isAfterUploadFile && <a onClick={openFileInNewTab}>{selectedFile.name}</a>}
    //   {displayPDFContent()}
    // </div>
export default Files;
