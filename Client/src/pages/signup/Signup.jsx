import { React, useState } from 'react'
import { Link, useNavigate,NavLink } from 'react-router-dom'
function Login() {
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: ''});
  function handleSubmit(e) {
    e.preventDefault();
    signupCustomer();

    async function signupCustomer() {
      try {
        debugger;
        const response = await fetch(`http://localhost:8080/signup`, {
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
          const customer = await response.json();
          localStorage.setItem("currentCustomer", JSON.stringify(customer[0]));
          navigate(`/customers/${customer[0].id}/home`)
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
      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <label >Email</label>
        <input value={input.email} onChange={(e) => setInput({email: e.target.value })} type="text" name='email' placeholder='cha@gmail.com' required />
        <button type='submit'>Submit</button>
        <br />
        <NavLink to={`/login`} >התחברות</NavLink>
      </form>
    </>
  )
}

export default Login