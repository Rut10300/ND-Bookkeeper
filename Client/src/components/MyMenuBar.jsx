import React from 'react';
import { Menubar } from 'primereact/menubar';

const MyMenuBar = ({ items }) => {
  // פונקציה רקורסיבית ליצירת תפריטים משובצים
  const renderItems = (menuItems) => {
    return menuItems.map((item) => {
      if (item.items) {
        // אם לפריט יש תפריטים משובצים, צור תפריט משני
        return (
          <Menubar.Submenu key={item.label} model={item.items} label={item.label} icon={item.icon}>
            {renderItems(item.items)}
          </Menubar.Submenu>
        );
      } else {
        // אם הפריט הוא עלה, צור פריט בתפריט
        return <Menubar.Item key={item.label} label={item.label} icon={item.icon} />;
      }
    });
  };

  return (
    <div className="card">
      <Menubar model={items}>{renderItems(items)}</Menubar>
    </div>
  );
};

export default MyMenuBar;
