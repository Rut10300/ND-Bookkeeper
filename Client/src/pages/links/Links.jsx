import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

function Links() {
  const [links, setLinks] = useState([]); // Initialize with an empty array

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

  return (
    <>
      <h1>לינקים שימושיים</h1>
      {links.map((link) => (
        <><a key={link.id} href={link.path} target="_blank">
          {link.name}
        </a><br /></>
      ))}
    </>
  );
}

export default Links;
