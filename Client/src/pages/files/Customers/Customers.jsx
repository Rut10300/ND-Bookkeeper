import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useParams, useOutletContext, NavLink } from "react-router-dom"
import SingleCustomer from '../Customers/SingleCustomer.jsx'
import UpdateWindow from '../../../components/UpdateWindow.jsx'
export default function Customers() {
  // Access the function:
  const [customers, setCustomers] = useState([]); // Initialize with an empty array
  const [updateCustomer, setUpdateCustomer] = useState(null); // Initialize with an empty array

  const generalFuncAndTools = useOutletContext();
  console.log(generalFuncAndTools);

  // Access the function:
  const userData = generalFuncAndTools.getUserData();

  console.log('userData', userData);
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/customers`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log(response.status);
        if (response.status === 200) {
          const fetchedArticles = await response.json();
          setCustomers(fetchedArticles);
          console.log(customers);
        } else {
          console.error('Error fetching articles:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching articles:', error);
      }
    };

    fetchArticles();
    debugger;
  }, []); // Empty dependency array to fetch articles only on mount

  return (
    <>
      <h1>Articles</h1>
      
      {updateCustomer != null && <UpdateWindow
        url={`customers/${updateCustomer.id}`}
        oldItem={updateCustomer}
        setOldItem={setUpdateCustomer}
        filteredItems={customers}
        setFilteredItems={setCustomers}
        allItems={customers}
        setAllItems={setCustomers}
        propertiesArr={["nickname",
          "first_name",
          "last_name",
          "phone",
          "cellphone",
          "city",
          "street",
          "building_number",
          "entity",
          "entity_number"]}

      />}
      <table>
        <thead>
          <tr>
            <th>מספר ישות</th>
            <th>ישות</th>
            <th>מספר בניין</th>
            <th>רחוב</th>
            <th>עיר</th>
            <th>פלאפון</th>
            <th>טלפון</th>
            <th>מייל</th>
            <th>שם משפחה</th>
            <th>שם פרטי</th>
            <th>שם משתמש</th>

          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr>
              <SingleCustomer customer={customer} />
              {userData.type == "manager" && <button onClick={() => generalFuncAndTools.deleteItemFunc(`customers/${customer.id}`, customer.id, customers, setCustomers)}> 🗑️ </button>}
              {userData.type == "manager" && <button onClick={() => setUpdateCustomer(customer)}> ✏️ </button>}
            </tr>


          ))}
        </tbody>
      </table>

    </>
  );
}