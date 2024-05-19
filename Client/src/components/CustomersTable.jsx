import React, { useState } from 'react';

function CustomersTable() {
  const [allCustomers, setAllCustomers] = useState([{ id: "132" }, { id: "dd" }]);
  const [a, seta] = useState(false);

  async function temp() {
    try {
      debugger;
      const response = await fetch(`http://localhost:8080/customers`, {
        method: "GET",
        headers: {
          'Content-type': 'application/json'
        },
      });

      if (!response.ok) {
        throw new Error(response.statusText);
      }
      console.log(response);
      const fetchedCustomers = await response.json();
      console.log(fetchedCustomers);
      setAllCustomers(fetchedCustomers); // Update state with fetched data
    }
    catch (error) {
      console.log(error);
    }
  }
  // הצגת הנתונים בתוך הרינדור (לדוגמה בתוך לולאה)
  return (
    <>
      <button onClick={() => {
           if (!a)
            temp();
        seta(!a);
     
      }
      }>oo</button>
      {!a && allCustomers == [] && <p>no ustomers</p>}
      {a && <div>{allCustomers.map((customer) => (
        <div key={customer.id}>
          {customer.id} - {customer.nickname} {customer.first_name} {customer.last_name}
        </div>))}</div>}
    </>
  );

}


export default CustomersTable;
