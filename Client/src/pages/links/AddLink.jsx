import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';

function AddLink() {
    const generalFuncAndTools = useOutletContext();
    const linkValues = {
        name: '',
        path: '',
    }
    const [addLink, setAddLink] = useState(linkValues);
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setAddLink({
            ...addLink,
            [name]: value
        })
    }
    async function saveDetails() {
        try {
            const response = await fetch(`http://localhost:8080/api/links`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(addLink)
            });

            if (response.status === 200) {
                alert('Success');
                
            } else {
                console.error('Error fetching links:', response.statusText);
            }
        } catch (error) {
            console.error('Error fetching links:', error);
        }
    }
    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault();
                saveDetails();
            }}>
                <label htmlFor="text">שם הקישור</label><br />
                <input type="text" name="name" onChange={(e) => handleInputChange(e)} /><br />
                <label htmlFor="text">הקישור</label><br />
                <input type="text" name="path" onChange={(e) => handleInputChange(e)} /><br />
                <button type="sumbit">שליחה</button>
            </form>
        </>
    );
}

export default AddLink;
