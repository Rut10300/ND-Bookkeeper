import { useState, useEffect } from 'react'
import { useOutletContext } from "react-router-dom"
import SingleMessage from './SingleMessage';
export default function Contacted() {
    const [messages, setMessages] = useState([]); // Initialize with an empty array
    const [showSingleMessage, setShowSingleMessage] = useState(null); // Initialize with an empty array

    const generalFuncAndTools = useOutletContext();
    console.log(generalFuncAndTools);

    const userData = generalFuncAndTools.getUserData();

    console.log('userData', userData);
    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/messages`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                if (response.status === 200) {
                    const fetchedMessages = await response.json();
                    setMessages(fetchedMessages);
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
            <h1>הודעות</h1>
            <table>
                <thead>
                    <tr>
                        <th>שם</th>
                        <th>מייל</th>
                        <th>תאריך</th>
                    </tr>
                </thead>
                <tbody>
                    {messages.map((message) => (
                        <tr onClick={() => setShowSingleMessage(message)}>
                            <td>{message.from_name}</td>
                            {message.is_read == 0 ? <td><b>{message.from_email}</b></td> : <td>{message.from_email}</td>}
                            <td>{message.formatted_time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {showSingleMessage != null && <SingleMessage message={showSingleMessage} messages={messages} setMessages={setMessages} setShowSingleMessage={setShowSingleMessage}
            />}
        </>
    );
}