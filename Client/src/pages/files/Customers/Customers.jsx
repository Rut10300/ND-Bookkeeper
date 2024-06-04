import { useState,useEffect } from 'react'
import { useNavigate, useLocation, useParams,useOutletContext,NavLink } from "react-router-dom"
import SingleCustomer from '../Customers/SingleCustomer.jsx'

export default function Customers() {

    const [articles, setArticles] = useState([]); // Initialize with an empty array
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
            setArticles(fetchedArticles);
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
        {userData.type == 'manager' && <NavLink to={`upload_article`} >
          להעלת מאמר
        </NavLink>}
        {articles.map((customer) => (
          <SingleCustomer key={customer.id} customer={customer} />
        ))}
      </>
    );
}