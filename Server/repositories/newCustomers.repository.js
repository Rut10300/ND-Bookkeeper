import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class NewCustomersRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createnewCustomerQuery = `INSERT INTO new_customers () VALUES ('${data.nickname}', '${data.first_name}')`;
        const [result] = await connection.query(createnewCustomerQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllNewCustomerQuery = `SELECT * FROM new_customers`
        const [result] = await connection.query(getAllNewCustomerQuery);
        console.log("pop");
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getNewCustomerQuery = `SELECT * FROM new_customers where id = "${id}"`
        const [result] = await connection.query(getNewCustomerQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateNewCustomerQuery = `UPDATE new_customers SET ? WHERE id = ?`;
        const [result] = await connection.query(updateNewCustomerQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteNewCustomerQuery = `DELETE FROM new_customers where id = ${id}`
        const [result] = await connection.query(deleteNewCustomerQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmail(email) {
        const connection = await Connect();
        console.log('getByEmail repository');
        const createNewCustomerQuery = `SELECT * FROM new_customers where email = "${email}"`;
        const [result] = await connection.query(createNewCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmailAndPassword(email, password) {
        console.log('get by email and password reposiyhjbh' + email + password);
        const connection = await Connect();
        const createNewCustomerQuery = `SELECT * FROM new_customers where email = "${email}" and temporary_password = "${password}"`;
        console.log(createNewCustomerQuery);
        const [result] = await connection.query(createNewCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new NewCustomersRepository();