import { Cursor } from 'mongoose';
import React, { useState, useEffect, useRef } from 'react';

function SingleCustomer({ customer }) {

  return (
    <>
      <h3>{customer.id}</h3>
      <p>{customer.email}</p>

    </>
  );
}

export default SingleCustomer;
