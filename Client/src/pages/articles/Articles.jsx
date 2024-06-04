import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import SingleArticle from './SingleArticle.jsx'
import UploadArticle from './UploadArticle.jsx'
function Articles() {
  const [articles, setArticles] = useState([]); // Initialize with an empty array
  const generalFuncAndTools = useOutletContext();
  console.log(generalFuncAndTools);

  // Access the function:
  const userData = generalFuncAndTools.getUserData();

  console.log('userData', userData);
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/articles`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log(response.status);
        if (response.status === 200) {
          const fetchedArticles = await response.json();
          console.log(fetchArticles + ' fetched articles');
          setArticles(fetchedArticles);
          console.log(articles+'ppppppp'+ ' articles');
        } else {
          console.error('Error fetching articles:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching articles:', error);
      }
    };

    fetchArticles();
  }, []); // Empty dependency array to fetch articles only on mount

  return (
    <>
      <h1>Articles</h1>
      {userData.type == 'manager' && <NavLink to={`upload_article`} >
        להעלת מאמר
      </NavLink>}
      <br/>
      {articles.map((article) => (
        <>
          {userData.type == 'manager' && <button onClick={() =>
            generalFuncAndTools.deleteItemFunc(`articles/${article.id}`, article.id, articles, setArticles)}>🗑️</button>}
          <SingleArticle key={article.id} article={article} />
        </>
      ))}
    </>
  );
}

export default Articles;
