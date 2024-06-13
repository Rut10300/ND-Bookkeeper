import React, { useState, useEffect, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';

import { InputTextarea } from "primereact/inputtextarea";
import { Button } from 'primereact/button';
function SingleMessage({ message, messages, setMessages, setShowSingleMessage }) {
    const generalFuncAndTools = useOutletContext();

    const updateMessage = { ...message }
    updateMessage.is_read = '1';
    delete updateMessage.formatted_time;
    //פתיחת חשבון מייל לשליחת תשובה
    const openEmailForSendingAnswer = () => {
        const subject = encodeURIComponent(`שלום ${message.from_name}, בנוגע לפנייתך ל ND - יועצת מס `);
        const url = `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${encodeURIComponent(message.from_email)}&su=${subject}`;
        window.open(url, '_blank');
    };
    async function deleteMessage() {

    }
    //לעדכון ההודעה להודעה שנקראה
    useEffect(() => {
        if(message.is_read=="1")
            return;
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
                    const response1 = await fetch(`http://localhost:8080/api/messages/${message.id}`, {
                        method: 'GET',
                        headers: {
                            'Content-type': 'application/json'
                        }                })
                    const po=await response1.json();
                    let currentIndex = messages.findIndex((e) => e.id == message.id);

                    setMessages((prev) => {
                        if(prev[0]){
                          prev = [...prev];
                          prev[currentIndex] = po[0];
                          return prev;
                        }
                        return po[0];
                      });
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
        <div>
            <h4>הודעה מאת - {message.from_name}</h4>
            <p>{message.body}</p>
            <div className="card flex justify-content-center">
                <Button label="כתיבת תשובה" onClick={openEmailForSendingAnswer} style={{ color: 'black' }} />
                <Button label="מחיקת ההודעה" onClick={() => {
                    generalFuncAndTools.deleteItemFunc(`messages/${message.id}`, message.id, messages, setMessages)
                    setShowSingleMessage(null)
                }
                } style={{ color: 'black' }} />
            </div>
        </div>
    );
}

export default SingleMessage;
