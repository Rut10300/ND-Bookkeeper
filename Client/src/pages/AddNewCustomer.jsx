import { useState } from 'react';
import { useNavigate } from "react-router-dom"

import { Form, FormField, Button, TextInput, Box } from 'grommet';

export default function AddNewCustomer() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  }

  async function saveDetails(e) {
    e.preventDefault(); // Prevent page reload

    try {
      const response = await fetch(`http://localhost:8080/api/temporary_passwords`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const insertId = await response.json();

      if (response.status === 500) {
        alert("Invalid email or password");
      } else if (response.status === 200) {
        setEmail('')
        alert("לקוח חדש התווסף למערכת בהצלחה ");
      }
    } catch (error) {
      alert("An error occurred!. Please try again ");
    }
  }

  return (
    <Form onSubmit={saveDetails}>
      <FormField name="email" htmlFor="text-input-email" label="Email">
        <TextInput id="text-input-email" name="email" type='email' value={email} onChange={handleInputChange} />
      </FormField>
      <Box direction="row" gap="medium">
        <Button type="submit" primary label="Submit" />
        <Button type="reset" label="Reset" onClick={() => setEmail('')} />
      </Box>
    </Form>
  );
}
