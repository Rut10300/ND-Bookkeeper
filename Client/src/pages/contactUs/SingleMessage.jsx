import React, { useState, useEffect, useRef } from 'react';

function SingleMessage({ message }) {
    const updateMessage = {...message}
    updateMessage.is_read = '1';
    delete updateMessage.formatted_time;
    useEffect(() => {
        const fetchMessages = async () => {
            
            try {
                const response = await fetch(`http://localhost:8080/api/messages/${message.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(updateMessage),
                });
                console.log(response.status);
                if (response.status === 200) {
                    const fetchedMessages = await response.json();
                } else {
                    console.error('Error fetching articles:', response.statusText);
                }
            } catch (error) {
                console.error('Error fetching articles:', error);
            }
        };

        fetchMessages();
    }, []); // Empty dependency array to fetch articles only on mount
    return (
        <>
          <h5>{message.body}</h5>
        </>
    );
}

export default SingleMessage;
