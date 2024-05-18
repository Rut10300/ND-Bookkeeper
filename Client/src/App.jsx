import React, { useState, useRef } from 'react';
import { Document, Page } from '@react-pdf/renderer';
import CustomersTable from './components/CustomersTable.jsx'

const App = () => {



  return (
    <div>

      <CustomersTable></CustomersTable>

    </div>
  );
};

export default App;
