import { useState } from 'react';
import { useNavigate } from "react-router-dom"

export default function AddNewCustomer() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  }

  async function saveDetails() {
    const customer = {
      email,
    };

    try {
      console.log(customer);
      const response = await fetch(`http://localhost:8080/api/temporary_passwords`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify(customer)
      });

      const insertId = await response.json();

      if (response.status == 500) {
        alert("Invalid email or password");
      } else if (response.status == 200) {
        console.log(insertId);
        alert("לקוח חדש התווסף למערכת בהצלחה ");
      }
    } catch (error) {
      alert("An error occurred!. Please try again ");
    }
  }

  return (
    <>
      <h1>Add Email</h1>
      <form onSubmit={(e) => {
        e.preventDefault();
        saveDetails();
      }}>
        <div id="form">
          <div>
            <label htmlFor="email">Email</label><br />
            <input id="email" className='notTouch' name="email" onChange={handleInputChange} type="email" placeholder='' required /><br />
          </div>
          <button type="submit" id='submitButton' className='submit' style={{ backgroundColor: "rgb(67, 148, 162)", color: 'white' }} >שליחה</button>
        </div>
      </form>
    </>
  )
}
