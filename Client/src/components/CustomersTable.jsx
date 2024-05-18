import React, { useState } from 'react';

async function CustomersTable() {
  const [allCustomers, setAllCustomers] = useState([{id:1222},{id:5555}]);

  try {
    const response = await fetch(`http://localhost:8080/customers`, {
      method: "GET",
      headers: {
        'Content-type': 'application/json'
      },
      mode: 'no-cors' // Set mode to 'no-cors' if CORS configuration is not possible
    });

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    const fetchedCustomers = await response.json();
    setAllCustomers(fetchedCustomers); // Update state with fetched data

    // הצגת הנתונים בתוך הרינדור (לדוגמה בתוך לולאה)
    return (
      <div>
        {allCustomers.map((customer) => (
          <div key={customer.id}> {/* הצגת פרטי לקוח */} </div>
        ))}
      </div>
    );
  } catch (error) {
    // ... טיפול בשגיאה
  }
}


export default CustomersTable;