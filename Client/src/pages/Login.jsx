import { React, useState, useRef, useEffect, createContext, useContext } from 'react'
import { Link, useNavigate, NavLink, useOutletContext } from 'react-router-dom'
import { Messages } from 'primereact/messages';
import { useMountEffect } from 'primereact/hooks';
import styles from '../css/login.module.css'
const MANAGER_EMAIL = 'rut10300@gmail.com'
import ForgotPaddword from '../components/ForgotPaddword'
function Login() {
  const msgs = useRef(null);
  const generalFuncAndTools = useOutletContext();
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: '', password: '' });
  const [isForgotPasswordShow, setIsForgotPasswordShow] = useState(false)
  function handleSubmit(e) {
    e.preventDefault();
    getCustomerData();

    async function getCustomerData() {
      try {
        const response = await fetch(`http://localhost:8080/api/account_management/login`, {
          method: 'POST',
          headers: {
            'Content-type': 'application/json'
          },
          body: JSON.stringify(input)
        });
        debugger;
        if (response.status == 500) {
          alert("Invalid email or password");
        }
        if (response.status == 200) {
          const user = await response.json();
          //localStorage.setItem("currentCustomer", JSON.stringify(user[0]));
          if (input.email == MANAGER_EMAIL) {
            console.log({ type: 'manager', id: user[0].id });
            generalFuncAndTools.setUserDataFunc({ type: 'manager', id: user[0].id });
            //console.log(generalFuncAndTools.getUserDataFunc() + ' login after customer');
            navigate(`/manager`);

          }
          else {
            ;
            await generalFuncAndTools.setUserDataFunc({ type: "customer", id: user[0].id });
            navigate(`/customers/${user[0].id}/home`);
          }
        }
        else if (response.status == 404) {
          alert("Incorrect username or password.")
          setInput({ email: '', password: '' })
        }
      }
      catch {
        alert("An error occurred!. Please try again ")
      }
    };

  }
  return (
    <>
      <div className={styles.bigDiv}>
        <h1>התחברות</h1>
        <form onSubmit={handleSubmit}>
          <label  >מייל</label>
          <input value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} type="text" name='email' placeholder='example@gmail.com' required /><br />
          <label>סיסמא</label>
          <input value={input.password} onChange={(e) => setInput({ ...input, password: e.target.value })} type="Password" placeholder='*********' required /><br />
          <button type='submit'>שליחה</button>
          <br />
          <NavLink to={`/signup`} >לקוח חדש?</NavLink>
          <br />
        </form>
        <button onClick={() => setIsForgotPasswordShow(true)}>שכחת סיסמא?</button>
        {isForgotPasswordShow && <ForgotPaddword />}
      </div>
    </>
  )
}

export default Login