import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useParams } from 'react-router-dom';

function UploadFiles() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [articleContent, setArticleContent] = useState(null);
  const [isAfterUploadFile, setIsAfterUploadFile] = useState(false);
  const { id } = useParams();

  async function uploadHandleSubmit() {
    setIsAfterUploadFile(true);
    const fileData = new FormData();
    fileData.append('file', selectedFile);
    fileData.append('title', selectedFile.name);
    // Consider providing a default value for ward_id if needed
    fileData.append('ward_id', null);

    try {
      const response = await fetch(`http://localhost:8080/api/articles/upload`, {
        method: 'POST',
        body: fileData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        // Handle specific error responses here (e.g., display an error message based on error code)
        alert(`Error uploading file: ${errorData.message || 'Unknown error'}`);
        return;
      }

      const insertId = await response.json();
      console.log(insertId);
      alert(`Article uploaded successfully with ID: ${insertId}`);
    } catch (error) {
      alert('An error occurred! Please try again.');
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file.type !== 'text/plain') { // Check for plain text (TXT)
      alert('Please select a TXT file');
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
      setArticleContent(e.target.result);
    };
    reader.readAsText(selectedFile); // Read as text for TXT files
  };

  const displayArticleContent = () => {
    if (articleContent) {
      return (
        <div>
          <p>ARTICLE uploaded successfully.</p>
          <pre>{articleContent}</pre> {/* Display content in a preformatted block */}
        </div>
      );
    } else {
      return <p>No TXT file selected or uploaded yet.</p>;
    }
  };

  return (
    <>
      <div>
        <input type="file" accept=".txt" onChange={handleFileChange} />
        <button onClick={() => uploadHandleSubmit()}>Upload</button>
        {isAfterUploadFile && <a onClick={openFileInNewTab}>{selectedFile.name}</a>}
        {displayArticleContent()}
      </div>
    </>
  );
}

export default UploadFiles;
