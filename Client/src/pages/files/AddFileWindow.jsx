import React, { useState, useRef } from 'react';
import { Link, NavLink, useParams, useOutletContext } from 'react-router-dom';
import { Document, Page } from '@react-pdf/renderer';

function AddFileWindow() {
    const generalFuncAndTools = useOutletContext();
    const userData = generalFuncAndTools.getUserData();
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileContent, setFileContent] = useState(null);
    const [isAfterUploadFile, setIsAfterUploadFile] = useState(false);
    const id = userData.id;


    async function uploadHandleSubmit() {
        setIsAfterUploadFile(true);
        const fileData = new FormData();
        fileData.append('file', selectedFile);
        fileData.append('name', selectedFile.name); // Add other data as needed
        fileData.append('from_id', id);
        debugger;
        try {
            const response = await fetch(`http://localhost:8080/api/files/general_files/upload`, {
                method: 'POST',
                body: fileData
            });
            const insertId = await response.json();
            if (response.status == 500) {
                alert("Invalid email or password");
            }
            if (response.status == 200) {
                console.log(insertId);
                alert("Success");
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

            <div>
                <h3>העלאת קובץ</h3>
                <input type="file" accept="application/pdf" onChange={handleFileChange}  />
                <br />
                <button onClick={() => uploadHandleSubmit()
                }>העלאה</button>
                {isAfterUploadFile && <a onClick={openFileInNewTab}>{selectedFile.name}</a>}
                {displayPDFContent()}
            </div>
        </>
    );
}

export default AddFileWindow;
