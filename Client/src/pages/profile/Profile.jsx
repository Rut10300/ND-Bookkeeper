import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import UpdateWindow from '../../components/UpdateWindow'
function Profile() {

    const generalFuncAndTools = useOutletContext();
    const userData = generalFuncAndTools.getUserData();
    const [customerDetails, setCustomerDetails] = useState([]);
    const [updateCustomer, setUpdateCustomer] = useState(null);
    useEffect(() => {
        const fetchCustomerDetails = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/customers/${userData.id}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (response.status === 200) {
                    const fetchedDetails = await response.json();
                    setCustomerDetails(fetchedDetails[0]);
                    console.log(customerDetails);
                } else {
                    console.error('Error fetching links:', response.statusText);
                }
            } catch (error) {
                console.error('Error fetching links:', error);
            }
        };

        fetchCustomerDetails();
    }, []);
    async function changePassword(){
        try {
            const response = await fetch(`http://localhost:8080/api/passwords/${userData.id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.status === 200) {
                const fetchedGetPassword = await response.json();
                
            } else {
                console.error('Error fetching links:', response.statusText);
            }
        } catch (error) {
            console.error('Error fetching links:', error);
        }
    }
    return (
        <>
            <div>
                <div>

                    <label htmlFor="nickname">שם ייחודי</label><br />
                    <label htmlFor="nickname">{customerDetails.nickname}</label><br />
                    <label htmlFor="firstName">* שם פרטי</label><br />
                    <label htmlFor="firstName">{customerDetails.first_name}</label><br />
                    <label htmlFor="lastName">* שם משפחה</label><br />
                    <label htmlFor="lastName">{customerDetails.last_name}</label><br />

                </div>
                <div>
                    <h3>כתובת</h3>
                    <label htmlFor="street">רחוב</label><br />
                    <label htmlFor="street">{customerDetails.street}</label><br />

                    <label htmlFor="city">* עיר</label><br />
                    <label htmlFor="city">{customerDetails.city}</label><br />

                    <label htmlFor="buildingNumber">מספר בניין</label><br />
                    <label htmlFor="buildingNumber">{customerDetails.building_number}</label><br />

                </div>
                <div>
                    <label htmlFor="phone">פלאפון</label><br />
                    <label htmlFor="phone">{customerDetails.phone}</label><br />
                    <label htmlFor="cellphone">טלפון בית</label><br />
                    <label htmlFor="cellphone">{customerDetails.cellphone} </label><br />
                    <label htmlFor="entity">ישות</label><br />
                    <label htmlFor="entity">{customerDetails.entity}</label><br />
                    <label htmlFor="entityNumber"> מספר ישות</label><br />
                    <label htmlFor="entityNumber"> {customerDetails.entity_number}</label><br />
                </div>
            </div>
            <button onClick={() =>
                changePassword()}>
                שינוי סיסמא
            </button>
            <button onClick={() =>
                setUpdateCustomer(customerDetails)}>
                ✏️
            </button>
            {updateCustomer != null && <UpdateWindow
                url={`customers/${updateCustomer.id}`}
                oldItem={updateCustomer}
                setOldItem={setUpdateCustomer}
                filteredItems={[{"jjd":"fjgjk"},customerDetails]}
                setFilteredItems={setCustomerDetails}
                allItems={[{"jjd":"fjgjk"},customerDetails]}
                setAllItems={setCustomerDetails}
                propertiesArr={["nickname", "first_name","last_name","phone","cellphone","city","street","building_number","entity","entity_number"]}

            />}
        </>
    );
}

export default Profile;
