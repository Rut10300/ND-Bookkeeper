import { useState } from 'react'
import { Link, useNavigate, NavLink, useOutletContext } from 'react-router-dom'


export default function ForgotPaddword() {
    const [input, setInput] = useState({ email: '', password: '' });
    const [emailSent, setEmailSent] = useState(false);
    const [isChooseNewPasswordShown, setIsChooseNewPasswordShown] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const generalFuncAndTools = useOutletContext();
    const userData = generalFuncAndTools.getUserData();
    function sendTempPasswordToEmail() {
        signupCustomer();
        async function signupCustomer() {
            try {

                const response = await fetch(`http://localhost:8080/api/account_management/forgot_password_${input.email}`, {
                    method: 'GET',
                    headers: {
                        'Content-type': 'application/json'
                    },
                });
                if (response.status == 500) {
                    alert("המייל או הסיסמא שהוזנו אינם תקינים");
                }
                if (response.status == 200) {
                    setEmailSent(true);
                }
                else if (response.status == 404) {
                    alert("כתובת המייל שלך אינה נמצאת במערכת שלנו")
                }
            }
            catch {
                alert(".התרחשה שגיאה! בבקשה נסה שוב ")
            }
        }
    }
    function checkTempPassword(e) {
        debugger;
        e.preventDefault();
        getCustomerData();
        async function getCustomerData() {
            try {
                console.log("befor");
                const response = await fetch(`http://localhost:8080/api/account_management/check_temporary_password`, {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                    },
                    body: JSON.stringify(input)
                });

                debugger;
                console.log("affter");
                if (response.status === 500) {
                    alert("המייל או הסיסמא שהוזנו אינם תקינים");
                }
                if (response.status === 304) {
                    alert("פג התוקף של הסיסמא שלך");
                }
                else if (response.status === 200) {
                    setIsChooseNewPasswordShown(true)
                }
                else if (response.status === 404) {
                    alert("Incorrect username or password.");
                }
            } catch (err) {
                alert("An error occurred. Please try again");
            }
        }
    }

    async function getCustomerData() {
        debugger;
        try {
            const response = await fetch(`http://localhost:8080/api/customers/where_email=${input.email}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json'
                },
            });
            debugger;
            if (response.status == 500) {
                alert("המייל שהוזן אינו קיים במערכת");
            }
            if (response.status == 200) {
                const data = await response.json();
                saveNewPassword(data[0].id)
            }
            else if (response.status == 404) {
                alert("כתובת המייל שלך אינה נמצאת במערכת שלנו")
            }
        }
        catch {
            alert(".התרחשה שגיאה! בבקשה נסה שוב ")
        }
    }

    async function saveNewPassword(id) {

        try {
            debugger;
            const response = await fetch(`http://localhost:8080/api/passwords/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify({ "id": id, "password": newPassword })
            });
            debugger;

            if (response.status === 500) {
                alert("המייל או הסיסמא שהוזנו אינם תקינים");
            }
            if (response.status === 304) {
                alert("פג התוקף של הסיסמא שלך");
            }
            else if (response.status === 200) {
                const response1 = await fetch(`http://localhost:8080/api/temporary_passwords/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-type': 'application/json'
                    },
                });
                alert("🐭 and 🦓");

            }
            else if (response.status === 404) {
                alert("Incorrect username or password.");
            }
        } catch (err) {
            alert("An error occurred. Please try again");
        }
    }
    return (
        <>
            <h1>שיחזור סיסמא</h1>
            <form onSubmit={e => checkTempPassword(e)}>
                <input value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} type="text" name='email' placeholder='cha@gmail.com' required />
                <label>אנא הכנס את כתובת המייל שלך</label>

            </form>
            {emailSent && <div> <h4>שלחנו לכתובת המייל שלך ססימא זמנית, אנא הכנס אותה:</h4>
                <input value={input.password} onChange={(e) => setInput({ ...input, password: e.target.value })} type="Password" placeholder='*********' required />
                <button type='Submit' onClick={e => checkTempPassword(e)}>אישור</button>
            </div>
            }
            {!emailSent && <button type="button" onClick={sendTempPasswordToEmail}>שליחת קוד אימות למייל</button>}
            {isChooseNewPasswordShown && <div>
                <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" name='password' placeholder='****' required />
                <button onClick={() => getCustomerData()}>שינוי</button>
            </div>}
        </>
    )
}

