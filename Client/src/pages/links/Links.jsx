import React, { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from 'react-router-dom';
import AddWindow from '../../components/AddWindow.jsx'
import UpdateWindow from '../../components/UpdateWindow.jsx';
function Links() {
  const [links, setLinks] = useState([]); // Initialize with an empty array
  const [isShowAddLinksWindow, setIsShowAddLinksWindow] = useState(false);
  const [uptadeLinksWindow, setUptadeLinksWindow] = useState(null);
  const generalFuncAndTools = useOutletContext();
  console.log(generalFuncAndTools);

  // Access the function:
  const userData = generalFuncAndTools.getUserData();

  console.log('userData', userData);
  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/links`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.status === 200) {
          const fetchedLinks = await response.json();
          setLinks(fetchedLinks);
        } else {
          console.error('Error fetching links:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching links:', error);
      }
    };

    fetchLinks();
  }, []); // Empty dependency array to fetch links only on mount
  // async function deleteLink(linkId) {
  //   debugger;
  //   console.log(linkId + ' deleted');
  //   try {
  //     //delete item form server
  //     const response = await fetch(`http://localhost:8080/api/links/${linkId}`, {
  //       method: "DELETE",
  //       headers: {
  //         "Content-type": "application/json",
  //       },
  //     });
  //     if (response.status === 200) {

  //     } else {
  //       console.error('Error fetching links:', response.statusText);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching links:', error);
  //   }

  //   // //delete item from screen
  //   // let currentItemIndex = filteredItems.findIndex((e) => e == item);
  //   // let tempItemsArr = [...filteredItems];
  //   // tempItemsArr.splice(currentItemIndex, 1);
  //   // setFilteredItems(tempItemsArr);
  //   // if (allItems && setAllItems) {
  //   //   currentItemIndex = allItems.findIndex((e) => e == item);
  //   //   tempItemsArr = [...allItems];
  //   //   tempItemsArr.splice(currentItemIndex, 1);
  //   //   setAllItems(tempItemsArr);
  //   // }


  // }
  return (
    <>
      <h1>לינקים שימושיים</h1>
      {userData.type == 'manager' && <button onClick={() => { setIsShowAddLinksWindow(true) }}>
        להוספת קישור ➕
      </button>}<br></br>
      {isShowAddLinksWindow && <AddWindow
        setIsAddWindowShow={setIsShowAddLinksWindow} baseItem={{
          name: '',
          path: ''
        }} propertiesArr={["name", "path"]} url={`links`} setFilteredItems={setLinks} />}
      {uptadeLinksWindow != null && <UpdateWindow
        url={`links/${uptadeLinksWindow.id}`}
        oldItem={uptadeLinksWindow}
        setOldItem={setUptadeLinksWindow}
        filteredItems={links}
        setFilteredItems={setLinks}
        allItems={links}
        setAllItems={setLinks}
        propertiesArr={["name", "path"]}

      />}
      {links.map((link) => (
        <>
          <a key={link.id} href={link.path} target="_blank">
            {link.name}
          </a>
          {userData.type == 'manager' && <button onClick={() =>
            generalFuncAndTools.deleteItemFunc(`links/${link.id}`, link.id, links, setLinks)}>
            🗑️
          </button>}
          {userData.type == 'manager' && <button onClick={() =>
            setUptadeLinksWindow(link)}>
            ✏️
          </button>}

          <br />
        </>

      ))}
    </>
  );
}

export default Links;
