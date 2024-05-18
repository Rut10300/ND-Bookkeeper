import React, { useState, useRef } from 'react';
import { Document, Page } from '@react-pdf/renderer';
import CustomersTable from './components/CustomersTable.jsx'

const Document = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const pdfRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file.type !== 'application/pdf') {
      alert('Please select a PDF file');
      return;
    }
    setSelectedFile(file);
  };

  const handleUpload = async () => {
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
      return (
        <div>
          <Document ref={pdfRef}>
            <Page size="A4">
              <object
                data={URL.createObjectURL(new Blob([fileContent], { type: 'application/pdf' }))}
                type="application/pdf"
                width="100%"
                height="500"
              />
            </Page>
          </Document>
        </div>
      );
    } else {
      return <p>No PDF file selected or uploaded yet.</p>;
    }
  };

  return (
    <div>

      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      {displayPDFContent()}
    </div>
  );
};

export default Document;
