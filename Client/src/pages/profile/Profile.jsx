import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import UpdateWindow from '../../components/UpdateWindow'
function Profile() {

    const generalFuncAndTools = useOutletContext();
    const userData = generalFuncAndTools.getUserData();
    const [customerDetails, setCustomerDetails] = useState([]);
    const [updateCustomerPassword, setUpdateCustomerPassword] = useState(null);
    const [updateCustomer, setUpdateCustomer] = useState(null);
    const [showVerifyPassword, setShowVerifyPassword] = useState(false);
    const [verifyPassword, setVerifyPassword] = useState('');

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
    async function changePassword() {
        try {
            const response = await fetch(`http://localhost:8080/api/passwords/${userData.id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    password: verifyPassword
                }),
            });
            if (response.status === 200) {
                debugger;
                const fetchedGetPassword = await response.json();
                setUpdateCustomerPassword(fetchedGetPassword[0]);
                setUpdatePassword(!updatePassword);

            } else if (response.status === 403) {
                alert("סיסמא שגויה");
            } else {
                console.error('Error fetching links:', response.statusText);
            }
        } catch (error) {
            console.error('Error fetching links:', error);
        }
    }
    return (
        <>
            <button onClick={() =>
                setShowVerifyPassword(!showVerifyPassword)}>
                שינוי סיסמא
            </button>

            {showVerifyPassword &&
                <div>
                    <label>הכנס את הסיסמא שלך</label>
                    <input type="password" placeholder='********' onChange={(e) => setVerifyPassword(e.target.value)}></input>
                    <button onClick={changePassword}>שלח</button>
                </div>}

            {updateCustomerPassword != null && <UpdateWindow
                url={`passwords/${userData.id}`}
                oldItem={updateCustomerPassword}
                setOldItem={setUpdateCustomerPassword}
                filteredItems={[{ "jjd": "fjgjk" }, updateCustomerPassword]}
                setFilteredItems={setUpdateCustomerPassword}
                allItems={[{ "jjd": "fjgjk" }, updateCustomerPassword]}
                setAllItems={setUpdateCustomerPassword}
                propertiesArr={["password"]}

            />}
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
                setUpdateCustomer(customerDetails)}>
                ✏️
            </button>
            {updateCustomer != null && <UpdateWindow
                url={`customers/${updateCustomer.id}`}
                oldItem={updateCustomer}
                setOldItem={setUpdateCustomer}
                filteredItems={[{ "jjd": "fjgjk" }, customerDetails]}
                setFilteredItems={setCustomerDetails}
                allItems={[{ "jjd": "fjgjk" }, customerDetails]}
                setAllItems={setCustomerDetails}
                propertiesArr={["nickname", "first_name", "last_name", "phone", "cellphone", "city", "street", "building_number", "entity", "entity_number"]}

            />}
        </>
    );
}

export default Profile;
