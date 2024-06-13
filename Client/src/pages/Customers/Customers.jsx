import { useState, useEffect } from 'react'
import { useOutletContext } from "react-router-dom"
import UpdateWindow from '../../components/UpdateWindow.jsx'
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { SelectButton } from 'primereact/selectbutton';

import styles from '../../css/customers.module.css'

export default function Customers() {
  // Access the function:
  const [customers, setCustomers] = useState([]); // Initialize with an empty array
  const [updateCustomer, setUpdateCustomer] = useState(null); // Initialize with an empty array

  const generalFuncAndTools = useOutletContext();
  console.log(generalFuncAndTools);
  const [sizeOptions] = useState([
    { label: 'L', value: 'normal' },
    { label: 'S', value: 'small' }
  ]);
  const [size, setSize] = useState(sizeOptions[1].value);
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
      <h1>לקוחות רשומים</h1>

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
      <div className='Card'>
        <div className="flex justify-content-center mb-4">
          <SelectButton value={size} onChange={(e) => setSize(e.value)} options={sizeOptions} />
        </div>
        <DataTable value={customers} className={styles.table} size={size} tableStyle={{ minWidth: '30rem' }}>
          <Column field="nickname" header="שם משתמש" />
          <Column field="first_name" header="שם פרטי" />
          <Column field="last_name" header="שם משפחה" />
          <Column field="email" header="מייל" />
          <Column field="phone" header="טלפון" />
          <Column field="cellphone" header="פלאפון" />
          <Column field="city" header="עיר" />
          <Column field="street" header="רחוב" />
          <Column field="building_number" header="מספר בניין" />
          <Column field="entity" header="ישות" />
          <Column field="entity_number" header="מספר ישות" />
          <Column
            header="מחיקה"
            body={(customer) => (
              <button onClick={() => generalFuncAndTools.deleteItemFunc(`customers/${customer.id}`, customer.id, customers, setCustomers)}> 🗑️ </button>
            )}
          />
          <Column
            header="עריכה"
            body={(customer) => (
              <button onClick={() => setUpdateCustomer(customer)}> ✏️ </button>
            )}
          />

        </DataTable>
      </div>
    </>
  );
}