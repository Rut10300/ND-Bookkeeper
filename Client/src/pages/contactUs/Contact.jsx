import React, { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    // קבלת התאריך והשעה הנוכחיים
    const now = new Date();

    // יצירת מחרוזת תאריך ושעה בפורמט המתאים
    const now_time = now.getFullYear() + '-' +
      ('0' + (now.getMonth() + 1)).slice(-2) + '-' +
      ('0' + now.getDate()).slice(-2) + ' ' +
      ('0' + now.getHours()).slice(-2) + ':' +
      ('0' + now.getMinutes()).slice(-2) + ':' +
      ('0' + now.getSeconds()).slice(-2);

    // שלח את המידע למייל של המנהל
    const data = {
      "from_email": email,
      "body": message,
      "sent_time": now_time, // פורמט מותאם ל-SQL datetime
      "is_read": "0",
      "from_name": name
    };

    console.log(data);

    debugger;
    try {
      const response = await fetch(`http://localhost:8080/api/messages`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      debugger;
      console.log(response.status);
      if (response.status == 500) {
        alert("Invalid email or password");
      } else if (response.status == 200) {

        alert('ההודעה נשלחה בהצלחה!');
      }
    } catch (error) {
      alert("An error occurred!. Please try again ");
    }    // ... (שלח את data למייל)

  };

  return (
    <div className="container">
      <h1>צור קשר</h1>
      <form id="contact-form" onSubmit={handleSubmit}>
        <label for="name">שם:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <br />

        <label for="email">דואר אלקטרוני:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <br />
        <label for="message">הודעה:</label>
        <textarea
          id="message"
          name="message"
          rows="10"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />

        <button type="submit">שלח</button>
      </form>
    </div>
  );
};

export default Contact;
