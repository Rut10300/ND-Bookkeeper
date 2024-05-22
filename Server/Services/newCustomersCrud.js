import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import { Connect, prepareResult } from './globalDBFunctions.js';

async function createNewCustomer(newCustomer) {
    var connection = await Connect();
    const createCustomerQuery = `INSERT INTO new_customers () VALUES ('${newCustomer.nickname}', '${newCustomer.first_name}')`;
    try {
        const [result]= await connection.query(createCustomerQuery)
            if (result.insertId > 0) {
                return prepareResult(false, 0, result.insertId)
            }
            else {
                return prepareResult(true, 0, 0);
            }

    }
    catch (err) {
        console.log(err);
    }
}
//getAllCustomers();
async function getAllNewCustomers() {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM new_customers`
    try {
        const [result] = await connection.query(createCustomerQuery); // פירוק מבנה נתונים לתוצאה תמציתית
        return prepareResult(false, 0, 0, result);
    }
    catch (err) {
        console.log(err);
    }
}
async function getNewCustomerById(email) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM new_customers where email = "${email}"`
    try {
        const [result]= await connection.query(createCustomerQuery);
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
    }
    catch (err) {
        console.log(err);
    }
}
//getCustomerById(13);
async function getNewCustomerByEmail(email) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM new_customers where email = "${email}"`;
    try {
        const [result]= await connection.query(createCustomerQuery);
    
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
    }
    catch (err) {
        console.log(err);
    }
}
async function updateNewCustomer(customer) {
    var connection = await Connect();
    const createCustomerQuery = `UPDATE new_customers SET ? WHERE id = ?`;
    const [result]= await connection.query(createCustomerQuery, [customer, customer.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
}
//deleteCustomer(13)
async function deleteNewCustomer(id) {
    var connection = await Connect();
    const createCustomerQuery = `DELETE FROM new_customers where id = ${id}`
    try {
        const [result]= await connection.query(createCustomerQuery);
            if (result.affectedRows > 0) {
                return prepareResult(false, result.affectedRows , 0)
            }
            else {
                return prepareResult(true, 0, 0);
            }
    }
    catch (err) {
        console.log(err);
    }
}
async function checkPassword(email, password) {
    var connection = await Connect();
    const createCustomerQuery = `SELECT * FROM new_customers where email = "${email}" and temporary_password ="${password}"`
    console.log(createCustomerQuery);
    try {
        const [result]= await connection.query(createCustomerQuery);
            if (result.length != 0) {
                return prepareResult(false, 0, 0, result)
            }
            else {
                return prepareResult(true, 0, 0);
            }
    }
    catch (err) {
        console.log(err);
    }
}
export default {
    createNewCustomer,
    getAllNewCustomers,
    getNewCustomerById,
    getNewCustomerByEmail,
    updateNewCustomer,
    deleteNewCustomer,
    checkPassword
};