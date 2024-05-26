import { useState } from 'react'
import { useNavigate, useLocation } from "react-router-dom"
export default function AddDetails() {
    const navigate = useNavigate();
    const userValues = {
        nickname: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        cellphone: '',
        city: '',
        street: '',
        buildingNumber: '',
        entity: '',
        entityNumber: ''
    }
    const [detailsAddUser, setDetailsAddUser] = useState(userValues);
    const [password, setPassword] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setDetailsAddUser({
            ...detailsAddUser,
            [name]: value
        })
    }


    async function saveDetails() {

        const customer = {
            password:password,
            nickname: detailsAddUser.nickname,
            first_name: detailsAddUser.firstName,
            last_name: detailsAddUser.lastName,
            email: detailsAddUser.email,

            street: detailsAddUser.street,
            city: detailsAddUser.city,

            phone: detailsAddUser.phone,
            cellphone: detailsAddUser.cellphone,
            building_number: detailsAddUser.buildingNumber,
            entity: detailsAddUser.entity,
            entity_number: detailsAddUser.entityNumber,
        }
        try {
            console.log(customer);
            const response = await fetch(`http://localhost:8080/api/customers`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(customer)
        
            });
            const insertId =await response.json();
            if (response.status == 500) {
                alert("Invalid email or password");
            }
            if (response.status == 200) {
                console.log(insertId);
                    navigate(`/customers/${insertId}/home`);
            }
        }
        catch {
            alert("An error occurred!. Please try again ")
        }
        //   if (userAfterPost.code == 200) {
        //     console.log(userAfterPost.params);
        //     localStorage.setItem("currentUser", JSON.stringify(userAfterPost.params));
        //     navigate(`/users/${userAfterPost.params.id}/home`);
        //   }
    }
    return (
        <>
            <h1>Add Details</h1>
            <form onSubmit={(e) => {
                e.preventDefault();
                saveDetails();
            }}>
                <div id="form">
                    <div>
                        <label htmlFor="password">סיסמא</label><br />
                        <input id="password" className='notTouch' name="password" onChange={(e) => setPassword(e.target.value)} type="password" placeholder='' /><br />
                        <label htmlFor="nickname">Nickname</label><br />
                        <input id="nickname" className='notTouch' name="nickname" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="firstName">* First Name</label><br />
                        <input id="firstName" className='notTouch' required name="firstName" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="lastName">* Last Name</label><br />
                        <input id="lastName" className='notTouch' required name="lastName" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="email">* Email</label><br />
                        <input id="email" className='notTouch' required name="email" type="email" onChange={(e) => handleInputChange(e)} placeholder='' /><br />
                    </div>
                    <div>
                        <h3>Address</h3>
                        <label htmlFor="street">Street</label><br />
                        <input id="street" className='notTouch' name="street" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="city">* City</label><br />
                        <input id="city" className='notTouch' required name="city" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="buildingNumber">Building Number</label><br />
                        <input id="buildingNumber" className='notTouch' name="buildingNumber" type="number" onChange={(e) => handleInputChange(e)} placeholder='' /><br />
                    </div>
                    <div>
                        <label htmlFor="phone">Phone</label><br />
                        <input id="phone" className='notTouch' name="phone" type="tel" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{10}" /><br />
                        <label htmlFor="cellphone">Cellphone</label><br />
                        <input id="cellphone" className='notTouch' name="cellphone" type="tel" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{10}" /><br />
                        <label htmlFor="entity">Entity</label><br />
                        <input id="entity" className='notTouch' name="entity" type="text" onChange={(e) => handleInputChange(e)} placeholder='' /><br />
                        <label htmlFor="entityNumber">Entity Number</label><br />
                        <input id="entityNumber" className='notTouch' name="entityNumber" type="text" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{1}" /><br />
                    </div>
                    <button type="sumbit" id='submitButton' className='submit' style={{ backgroundColor: "rgb(67, 148, 162)", color: 'white' }} >Add</button>
                </div>
            </form>
        </>
    )
}