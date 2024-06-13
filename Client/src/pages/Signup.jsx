import { React, useState } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { InputOtp } from 'primereact/inputotp';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

function Signup() {
  const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => {
      if (prevActiveStep === steps.length - 1) {
        return 0; // Reset to step 0 after finishing all steps
      } else {
        return prevActiveStep + 1;
      }
    })
  }



  const navigate = useNavigate();
  const [input, setInput] = useState({ email: '', password: '' });
  const [emailSent, setEmailSent] = useState(false);
  function handleSubmit() {
    handleNext();
    signupCustomer();
    async function signupCustomer() {
      try {
        debugger;
        const response = await fetch(`http://localhost:8080/api/account_management/signup`, {
          method: 'POST',
          headers: {
            'Content-type': 'application/json'
          },
          body: JSON.stringify(input)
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
    };

  }

  function submitl(e) {
    e.preventDefault();
    getCustomerData(navigate);

    async function getCustomerData(navigate) {
      try {
        console.log("befor");
        const response = await fetch(`http://localhost:8080/api/account_management/new_customer_login`, {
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
          const customer = await response.json();
          navigate(`/customers/${customer.email}/addDetails`);
          //window.location.href = `/customers/${customer.email}/addDetails`;//להעיף מפהההההההה :)
        }
        else if (response.status === 404) {
          alert("Incorrect username or password.");
        }
      } catch (err) {
        alert("An error occurred. Please try again");
      }
    }
  }
  return (
    <>
     <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length ? (
        <Typography sx={{ mt: 2, mb: 1 }}>
          All steps completed - starting over
        </Typography>
      ) : (
        <div>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
        </div>
      )}
    </Box>
      <h1>הרשמה</h1>
      <form onSubmit={e => submitl(e)}>
        <label >מייל</label>
        <input value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} type="text" name='email' placeholder='cha@gmail.com' required />
        {emailSent && <div> <h4>שלחנו לכתובת המייל שלך ססימא זמנית, אנא הכנס אותה:</h4>
          <div className="card flex justify-content-center">
            <InputOtp
              value={input.password}
              onChange={(e) => setInput({ ...input, password: e.value })}
              length={8}
              required
              mask
            />
          </div>
          <button type='submit'>שליחה</button>
        </div>
        }
        <br />
        <NavLink to={`/login`} >התחברות</NavLink>
      </form>
      <button type="button" onClick={handleSubmit}>שליחת קוד אימות למייל</button>

    </>
  )
}

export default Signup