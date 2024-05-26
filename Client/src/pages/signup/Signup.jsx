import { React, useState } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: '', password: '' });
  const [emailSent, setEmailSent] = useState(false);

  function handleSubmit() {
    signupCustomer();

    async function signupCustomer() {
      try {
        debugger;
        const response = await fetch(`http://localhost:8080/api/signup`, {
          method: 'POST',
          headers: {
            'Content-type': 'application/json'
          },
          body: JSON.stringify(input)
        });
        if (response.status == 500) {
          alert("Invalid email or password");
        }
        if (response.status == 200) {
          setEmailSent(true);
        }
        else if (response.status == 404) {
          alert("כתובת המייל שלך אינה נמצאת במערכת שלנו")

        }
      }
      catch {
        alert("An error occurred!. Please try again ")
      }
    };

  }

  function submitl() {
    getCustomerData(navigate);

    async function getCustomerData(navigate) {
      try {
        debugger;
        const response = await fetch(`http://localhost:8080/api/new_customer_login`, {
          method: 'POST',
          headers: {
            'Content-type': 'application/json'
          },
          body: JSON.stringify(input)
        });
        debugger;
        console.log(response.status);
        if (response.status === 500) {
          alert("Invalid email or password");
        }
        if (response.status === 304) {
          alert("פג התוקף של הסיסמא שלך");
        }
        else if (response.status === 200) {
          debugger;
          console.log("po");
          const customer = await response.json();
          //navigate(`/customers/${customer.email}/home`);
          window.location.href = `/customers/${customer.email}/addDetails`;//להעיף מפהההההההה :)
        }
        else if (response.status === 404) {
          alert("Incorrect username or password.");
          setInput({ email: '', password: '' });
        }
      } catch (err) {
        alert("An error occurred. Please try again");
      }
    }
  }
  return (
    <>
      <h1>Signup</h1>
      <form onSubmit={submitl}>
        <label >Email</label>
        <input value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} type="text" name='email' placeholder='cha@gmail.com' required />
        {emailSent && <div> <h4>שלחנו לכתובת המייל שלך ססימא זמנית, אנא הכנס אותה:</h4>
          <input value={input.password} onChange={(e) => setInput({ ...input, password: e.target.value })} type="Password" placeholder='*********' required />
          <button type='submit'>Submit</button>
        </div>
        }
        <br />
        <NavLink to={`/login`} >התחברות</NavLink>
      </form>
      <button onClick={() => handleSubmit()}>שליחת קוד אימות למייל</button>

    </>
  )
}

export default Signup