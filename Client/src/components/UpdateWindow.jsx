import React, { useState, useEffect } from 'react'

function UpdateCommentWindow({ url, oldItem, setOldItem, filteredItems, setFilteredItems, allItems, setAllItems, propertiesArr, setItemInAdditionalWindow=null }) {

  const [newItem, setNewItem] = useState({ ...oldItem })

  function handleSubmit(e) {
    debugger;
    e.preventDefault();
    try {
      (async () => {
        const response = await fetch(`http://localhost:8080/api/${url}`, {
          method: "PUT",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(newItem),
        });
        
        if (!response.ok) {
          throw response.statusText;
        }
        debugger;


        const data = await response.json();
        let currentIndex = filteredItems.findIndex((e) => e == oldItem);
        debugger;
        const p=`http://localhost:8080/api/${url}/${data}`;
        const response1 = await fetch(`http://localhost:8080/api/${url}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json'
            }                })
        const po=await response1.json();
        setFilteredItems((prev) => {
          prev = [...prev];
          prev[currentIndex] = po[0];
          return prev;
        });
        if (allItems && setAllItems) {
          currentIndex = allItems.findIndex((e) => e == oldItem);
          setAllItems((prev) => {
            prev = [...prev];
            prev[currentIndex] = po[0];
            return prev;
          });
        }
        
        setNewItem(data);
        setOldItem(null);
        if (setItemInAdditionalWindow != null)
          setItemInAdditionalWindow(data);
      })();
    }
    catch {
      alert(`An error occurred. Please try again `);
    }
  }

  return (
    <div >
      <div >
        <p onClick={() => setOldItem(null)}>❌</p>
        <form onSubmit={handleSubmit}>
          {propertiesArr.map((prop) => {
            return (
              <>
                <label>{prop}</label>
                <input onChange={(e) => setNewItem(prev => {
                  let tempItem = { ...prev };
                  tempItem[prop] = e.target.value;
                  return tempItem;
                })} value={newItem[prop]}></input><br />
              </>
            )
          })}
          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  )

}

export default UpdateCommentWindow