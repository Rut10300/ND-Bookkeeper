import { useState } from 'react'
import { useNavigate, useLocation, useParams,useOutletContext } from "react-router-dom"
import { Password } from 'primereact/password';
import Stepper from '@mui/material/Stepper';
import Box from '@mui/material/Box';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
export default function AddDetails() {
    const generalFuncAndTools = useOutletContext();

    const steps = ['מה המייל שלך?', 'אימות מייל', 'הוספת פרטים'];
    const [activeStep, setActiveStep] = useState(2);
    const { email } = useParams();
    console.log(email + "email");
    const navigate = useNavigate();
    const userValues = {
        nickname: '',
        firstName: '',
        lastName: '',
        email: email,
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
            password: password,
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
            debugger;
            const response = await fetch(`http://localhost:8080/api/customers`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(customer)

            });
            debugger;
            const j = await response.json();

            debugger;
            if (response.status == 500) {
                alert("Invalid email or password");
            }
            if (response.status == 200) {
                navigate(`/customers/${j}/home`);
                generalFuncAndTools.setUserDataFunc({ type: 'customer', id: j });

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
         <Box sx={{ width: '60%',marginRight:"15vw" ,marginTop:"5vh"}} >
      <Stepper activeStep={2} >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper></Box>
            <h1>Add Details</h1>
            <form onSubmit={(e) => {
                e.preventDefault();
                saveDetails();
            }}>
                <div id="form">
                    <div>
                        <label htmlFor="password">סיסמא</label><br />
                        {/* <input id="password" className='notTouch' name="password" onChange={(e) => setPassword(e.target.value)} type="password" placeholder='' /><br /> */}
                        <div className="card flex justify-content-center">
                            <Password value={password}  name="password" onChange={(e) => setPassword(e.target.value)} toggleMask />
                        </div>
                        <label htmlFor="nickname">שם ייחודי</label><br />
                        <input id="nickname" className='notTouch' name="nickname" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="firstName">* שם פרטי</label><br />
                        <input id="firstName" className='notTouch' required name="firstName" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="lastName">* שם משפחה</label><br />
                        <input id="lastName" className='notTouch' required name="lastName" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                    </div>
                    <div>
                        <h3>כתובת</h3>
                        <label htmlFor="street">רחוב</label><br />
                        <input id="street" className='notTouch' name="street" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="city">* עיר</label><br />
                        <input id="city" className='notTouch' required name="city" onChange={(e) => handleInputChange(e)} type="text" placeholder='' /><br />
                        <label htmlFor="buildingNumber">מספר בניין</label><br />
                        <input id="buildingNumber" className='notTouch' name="buildingNumber" type="number" onChange={(e) => handleInputChange(e)} placeholder='' /><br />
                    </div>
                    <div>
                        <label htmlFor="phone">פלאפון</label><br />
                        <input id="phone" className='notTouch' name="phone" type="tel" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{10}" /><br />
                        <label htmlFor="cellphone">טלפון בית</label><br />
                        <input id="cellphone" className='notTouch' name="cellphone" type="tel" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{10}" /><br />
                        <label htmlFor="entity">ישות</label><br />
                        <input id="entity" className='notTouch' name="entity" type="text" onChange={(e) => handleInputChange(e)} placeholder='' /><br />
                        <label htmlFor="entityNumber"> מספר ישות</label><br />
                        <input id="entityNumber" className='notTouch' name="entityNumber" type="text" onChange={(e) => handleInputChange(e)} placeholder='' pattern="[0-9]{2}" /><br />
                    </div>
                    <button type="sumbit" id='submitButton' className='submit' style={{ backgroundColor: "rgb(67, 148, 162)", color: 'white' }} >שליחה</button>
                </div>
            </form>
        </>
    )
}