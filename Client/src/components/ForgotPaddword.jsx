import { useState } from 'react'
import { Routes, Route, NavLink, Link, Outlet } from "react-router-dom"

export default function ForgotPaddword() {
    const [input, setInput] = useState({ email: '', password: '' });
    const [emailSent, setEmailSent] = useState(false);
    const [isChooseNewPasswordShown, setIsChooseNewPasswordShown] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    function handleSubmit() {
        signupCustomer();
        async function signupCustomer() {
            try {
                debugger;
                const response = await fetch(`http://localhost:8080/api/customers/forgot_password_${input.email}`, {
                    method: 'GET',
                    headers: {
                        'Content-type': 'application/json'
                    },
                });

                console.log(response);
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

    function submitl(e) {
        debugger;
        e.preventDefault();
        getCustomerData();
        async function getCustomerData() {
            try {
                console.log("befor");
                const response = await fetch(`http://localhost:8080/api/new_customers/check_password`, {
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
    async function saveNewPassword() {
        try {
            debugger;
            const response = await fetch(`http://localhost:8080/api/passwords/68`, {
                method: 'PUT',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify({ "id": "68", "password": newPassword })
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
                const response1 = await fetch(`http://localhost:8080/api/new_customers/28`, {
                    method: 'DELETE',
                    headers: {
                        'Content-type': 'application/json'
                    },
                });
                alert("🐭");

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
            <form onSubmit={e => submitl(e)}>
                <label >מייל</label>
                <input value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} type="text" name='email' placeholder='cha@gmail.com' required />

            </form>
            {emailSent && <div> <h4>שלחנו לכתובת המייל שלך ססימא זמנית, אנא הכנס אותה:</h4>
                <input value={input.password} onChange={(e) => setInput({ ...input, password: e.target.value })} type="Password" placeholder='*********' required />
                <button type='submit' onClick={(e) => submitl(e)}>שליחה</button>
            </div>
            }
            <button type="button" onClick={handleSubmit}>שליחת קוד אימות למייל</button>
            {isChooseNewPasswordShown && <div>
                <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" name='password' placeholder='****' required />
                <button onClick={() => saveNewPassword()}>שינוי</button>
            </div>}
        </>
    )
}
