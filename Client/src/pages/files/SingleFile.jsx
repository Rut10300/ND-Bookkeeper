import React, { useState, useEffect, useRef } from 'react';
import { NavLink,useOutletContext } from 'react-router-dom';
import { pdfjs } from 'react-pdf';
import html2canvas from 'html2canvas';

function SingleFile({ file }) {
  const generalFuncAndTools = useOutletContext();
  const userData = generalFuncAndTools.getUserData();
  async function showPdf(file_id) {
    try {
      const response = await fetch(`http://localhost:8080/api/files/general_files/download/${file_id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.status === 200) {
        const blob = await response.blob();
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.target = '_blank';
        link.click();
      } else {
        console.error('Error fetching general files:', response.statusText); // Handle API errors more gracefully
      }
    } catch (error) {
      console.error('Error fetching general files:', error);
    }
  }
  return (
    <>
    
      <button onClick={() => { showPdf(file.file_id ? file.file_id : file.id) }}>{file.name == null ? 'להצגת המסמך' : file.name}</button>
    </>
  );
}

export default SingleFile;
