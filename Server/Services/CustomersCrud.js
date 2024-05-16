import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import { Connect, prepareResult } from './connectToDB.js';

// createCustomer( {
//     nickname: '12313213',
//     first_name: 'jjj',
//     last_name: 'Smith',
//     email: 'jaqddh@xe.com',
//     phone: '123-456-7890',
//     cellphone: '987-654-3210',
//     city: 'New York',
//     street: '123 Main Street',
//     building_number: 5,
//     entity: 'ACME Corp.',
//     entity_number: '23132'
//   })
async function createCustomer(newCustomer) {
    var connection = await Connect();
    const createCustomerQuery = `INSERT INTO customers (nickname, first_name, last_name,email,phone,cellphone, city,street,building_number,entity,entity_number) VALUES ('${newCustomer.nickname}', '${newCustomer.first_name}','${newCustomer.last_name}', '${newCustomer.email}','${newCustomer.phone}','${newCustomer.cellphone}','${newCustomer.city}','${newCustomer.street}','${newCustomer.building_number}', '${newCustomer.entity}','${newCustomer.entity_number}')`;
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            if (result.insertId > 0) {
                return prepareResult(false, 0, result.insertId)
            }
            else {
                return prepareResult(true, 0, 0);
            }
        });

    }
    catch (err) {
        console.log(err);
    }
}
//getAllCustomers();
async function getAllCustomers() {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM customers`
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            return prepareResult(false, 0, 0, result);
        });
    }
    catch (err) {
        console.log(err);
    }
}

//getCustomerById(13);
async function getCustomerById(id) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM customers where id = ${id}`
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
        });
    }
    catch (err) {
        console.log(err);
    }
}

//getCustomerByEmail('jasj5ככs5v66ככddh@xe.com');
async function getCustomerByEmail(email) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM customers where email = "${email}"`
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
        });
    }
    catch (err) {
        console.log(err);
    }
}

//getCustomerByEntity_number(5);
async function getCustomerByEntity_number(entity_number) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM customers where entity_number = ${entity_number}`
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
        });
    }
    catch (err) {
        console.log(err);
    }
}

//deleteCustomer(13)
async function deleteCustomer(id) {
    var connection = await Connect();
    const createCustomerQuery = `DELETE FROM customers where id = ${id}`
    try {
        connection.query(createCustomerQuery, function (err, result) {
            if (err) throw err;
            if (result.affectedRows > 0) {
                return prepareResult(false, 0, 0)
            }
            else {
                return prepareResult(true, 0, 0);
            }
        });
    }
    catch (err) {
        console.log(err);
    }
}

// updateCustomer({
//     id: 9,
//     nickname: '12313213',
//     first_name: 'jjj',
//     last_name: 'Smith',
//     email: 'חדש',
//     phone: '123-456-7890',
//     cellphone: '987-654-3210',
//     city: 'New d',
//     street: '123 Main Street',
//     building_number: 5,
//     entity: 'ACME hhhhhhhhhhhhhhhh.',
//     entity_number: '132'
// })
async function updateCustomer(customer) {
    var connection = await Connect();

    const createCustomerQuery = `UPDATE customers SET ? WHERE id = ?`;
    connection.query(createCustomerQuery,[customer, customer.id], function (err, result) {
        if (err) throw err;
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    });
}

export default  {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    getCustomerByEntity_number,
    getCustomerByEmail,
    deleteCustomer,
    updateCustomer    
 };