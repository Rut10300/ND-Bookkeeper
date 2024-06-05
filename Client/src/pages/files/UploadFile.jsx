import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useParams, useOutletContext } from 'react-router-dom';
import { pdfjs } from 'react-pdf';
import html2canvas from 'html2canvas';
const MANAGER_EMAIL = 'rut10300@gmail.com'
function UploadFiles() {
    const [message, setMessage] = useState('');
    const[toEmail,setToEmail]=useState(MANAGER_EMAIL);
    const generalFuncAndTools = useOutletContext();
    const userData = generalFuncAndTools.getUserData();
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileContent, setFileContent] = useState(null);
    const [isAfterUploadFile, setIsAfterUploadFile] = useState(false);
    const id = userData.id;


    async function uploadHandleSubmit() {
        console.log(id);
        setIsAfterUploadFile(true);
        const fileData = new FormData();
        fileData.append('file', selectedFile);
        fileData.append('name', selectedFile.name); // Add other data as needed
        fileData.append('from_id', id);
        console.log(message);
        fileData.append('message', message);
        var response=null;
        try {
            response = await fetch(`http://localhost:8080/api/customers/where_email=${toEmail}`, {
                method: 'GET',
            });

            if (response.status == 500) {
                alert("Invalid email or password");
            }}
        catch {
            alert("An error occurred!. Please try again ")
        }
        debugger;
        const data=await response.json();
        console.log(data[0].id);
        fileData.append('to_id', data[0].id);
        debugger;
        try {
            const response = await fetch(`http://localhost:8080/api/files/upload`, {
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
                <input type="file" accept="application/pdf" onChange={handleFileChange}  />
                {userData.type=='manager' && <input type='email' accept="text" onChange={(e)=>setToEmail(e.target.value)} placeholder='email' />}
                <br />
                <input type="text" onChange={(e) => setMessage(e.target.value)} placeholder='message'/>
                <button onClick={() => uploadHandleSubmit()
                }>העלאה</button>
                {isAfterUploadFile && <a onClick={openFileInNewTab}>{selectedFile.name}</a>}
                {displayPDFContent()}
            </div>
        </>
    );
}

export default UploadFiles;
