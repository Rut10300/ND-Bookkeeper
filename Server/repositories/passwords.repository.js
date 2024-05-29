import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class PasswordRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        console.log("i am not come to heat");
        console.log(data);
        const connection = await Connect();
        const createPasswordQuery = `INSERT INTO passwords (id,password) VALUES(${data.id},"${data.password}")`;
        console.log(createPasswordQuery);
        const [result] = await connection.query(createPasswordQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const createPasswordsQuery = `SELECT * FROM passwords`;
        const [result] = await connection.query(createPasswordsQuery);
        console.log("pop");
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        console.log('password repository',id);
        const connection = await Connect();
        const createPasswordsQuery = `SELECT * FROM passwords where id = ${id}`
        const [result] = await connection.query(createPasswordsQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const createPasswordsQuery = `UPDATE passwords SET ? WHERE id = ?`;
        const [result] = await connection.query(createPasswordsQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const createPasswordsQuery = `DELETE FROM passwords where id = ${id}`
        const [result] = await connection.query(createPasswordsQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByIdAndPassword(id, password) {
        var connection = await Connect();
        console.log('passwords repository '+id+' kjk '+password);
        const createPasswordsQuery = `select * from passwords where id = ${id} and password =${password}`;
        const [result] = await connection.query(createPasswordsQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            console.log("i cann");
            return prepareResult(true, 0, 0);
        }

    }
}
export default new PasswordRepository();