import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class TemporaryPasswordsRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const email = data.email;
        const temporary_password = data.temporary_password ? `'${data.temporary_password}'` : null;
        var formattedDate = null;
        if (data.paswword_creation_date) {
            const parsedDate = new Date(data.paswword_creation_date);
            const timeZoneOffset = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
            const adjustedDate = new Date(parsedDate.getTime() + timeZoneOffset);
            formattedDate = adjustedDate ? `'${adjustedDate.toISOString().slice(0, 19)}'` : `'${parsedDate.toISOString().slice(0, 19)}'`;
        }

        const createnewCustomerQuery = `INSERT INTO temporary_passwords (email,temporary_password,paswword_creation_date) VALUES ('${email}',${temporary_password},${formattedDate})`;
        console.log(createnewCustomerQuery);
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
        const getAllNewCustomerQuery = `SELECT * FROM temporary_passwords`
        const [result] = await connection.query(getAllNewCustomerQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getNewCustomerQuery = `SELECT * FROM temporary_passwords where id = "${id}"`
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
        const updateNewCustomerQuery = `UPDATE temporary_passwords SET ? WHERE id = ?`;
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
        const deleteNewCustomerQuery = `DELETE FROM temporary_passwords where id = ${id}`
        const [result] = await connection.query(deleteNewCustomerQuery);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmail(email) {
        const connection = await Connect();
        const createNewCustomerQuery = `SELECT * FROM temporary_passwords where email = "${email}"`;
        const [result] = await connection.query(createNewCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmailAndPassword(email, password) {
        const connection = await Connect();
        const createNewCustomerQuery = `SELECT * FROM temporary_passwords where email = "${email}" and temporary_password = "${password}"`;
        const [result] = await connection.query(createNewCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new TemporaryPasswordsRepository();