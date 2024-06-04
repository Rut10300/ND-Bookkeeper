import { Cursor } from 'mongoose';
import React, { useState, useEffect, useRef } from 'react';

function SingleCustomer({ customer }) {

  return (
    <>
      <td>{customer.entity_number}</td>
      <td>{customer.entity}</td>
      <td>{customer.building_number}</td>
      <td>{customer.street}</td>
      <td>{customer.city}</td>
      <td>{customer.cellphone}</td>
      <td>{customer.phone}</td>
      <td>{customer.email}</td>
      <td>{customer.last_name}</td>
      <td>{customer.first_name}</td>
      <td>{customer.nickname}</td>
    </>
  );
}

export default SingleCustomer;
