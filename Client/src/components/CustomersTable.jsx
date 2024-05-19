import React, { useState } from 'react';

function CustomersTable() {
  const [allCustomers, setAllCustomers] = useState([]);
  async function temp() {
    try {
      const response = await fetch(`http://localhost:8080/customers`, {
        method: "GET",
        headers: {
          'Content-type': 'application/json'
        },
        mode: 'no-cors' // Set mode to 'no-cors' if CORS configuration is not possible
      });
[]
      if (!response.ok) {
        console.log('response2 ' + response);
        console.log('ho no i am hear');
        throw new Error(response.statusText);
      }
      console.log('response3 ' + response);
      const fetchedCustomers = await response.json();
      console.log('fetchedCustomers ' + fetchedCustomers);
      setAllCustomers(fetchedCustomers); // Update state with fetched data
    }
    catch (error) {
      console.log(error);
    }
  }
  temp();
  // הצגת הנתונים בתוך הרינדור (לדוגמה בתוך לולאה)
  return (
    <>
      <p>looooooo</p>
      {allCustomers.map((customer) => (
        <div key={customer.id}>
          {/* הצגת פרטי לקוח מתוך customer */}
          <p>שם: {customer.name}</p>
          <p>תעודת זהות: {customer.id}</p>
          {/* ... הצגת פרטי לקוח נוספים */}
        </div>))}
            </>
  );

}


export default CustomersTable;
// {allCustomers.map((customer) => (
//   <div key={customer.id}> {/* הצגת פרטי לקוח */} </div>
// ))}