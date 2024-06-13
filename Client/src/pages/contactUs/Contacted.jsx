import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useParams, useOutletContext, NavLink } from "react-router-dom"
import SingleMessage from './SingleMessage';
export default function Contacted() {
    // Access the function:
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
                console.log(response.status);
                if (response.status === 200) {
                    const fetchedMessages = await response.json();
                    setMessages(fetchedMessages);
                    console.log(messages);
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

            {/* {updateCustomer != null && <UpdateWindow
        url={`customers/${updateCustomer.id}`}
        oldItem={updateCustomer}
        setOldItem={setUpdateCustomer}
        filteredItems={customers}
        setFilteredItems={setCustomers}
        allItems={customers}
        setAllItems={setCustomers}
        propertiesArr={["nickname",
          "first_name",
          "last_name",
          "phone",
          "cellphone",
          "city",
          "street",
          "building_number",
          "entity",
          "entity_number"]}

      />} */}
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
                        <tr onClick={()=>setShowSingleMessage(message)}>
                            <td>{message.from_name}</td>
                            {message.is_read == 0 ? <td><b>{message.from_email}</b></td> : <td>{message.from_email}</td>}
                            <td>{message.formatted_time}</td>
                            {/* <button onClick={() => generalFuncAndTools.deleteItemFunc(`message/${customer.id}`, customer.id, customers, setCustomers)}> 🗑️ </button>
              <button onClick={() => setUpdateCustomer(massage)}> ✏️ </button> */}
                        </tr>


                    ))}
                </tbody>
            </table>
            {showSingleMessage!=null&&<SingleMessage message={showSingleMessage} />}
        </>
    );
}