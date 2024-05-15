import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import connectToDB from './connectToDB.js';

async function createCustomer(customer){
    const connection = await connectToDB();
   //מה התחליף עכשיו לגישה אל הDB ??? `INSERT INTO users וכו
    return customer;
}


createCustomer( {
    nickname: 'ooo',
    firstName: 'jjj',
    lastName: 'Smith',
    email: 'jane.sh@example.com',
    phone: '123-456-7890',
    cellphone: '987-654-3210',
    city: 'New York',
    street: '123 Main Street',
    buildingNumber: 5,
    entity: 'ACME Corp.',
    entityNumber: '45'
  })