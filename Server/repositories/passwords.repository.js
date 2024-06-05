import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'
import bcrypt from 'bcrypt';

class PasswordRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createPasswordQuery = `INSERT INTO passwords (id,password) VALUES(${data.id},"${data.password}")`;
        console.log("ll");
        const [result] = await connection.query(createPasswordQuery)
        console.log("ujj");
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
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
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
        console.log(data.password);
        const kl=await hashPasswordWithUserId(data.password)
        const ko={id:data.id,password:kl}
        
        const connection = await Connect();
        const createPasswordsQuery = `UPDATE passwords SET ? WHERE id = ?`;
        const [result] = await connection.query(createPasswordsQuery, [ko, data.id])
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
async function hashPasswordWithUserId(password) {
    const saltRounds = 10;
    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        console.log('Hashed password:', hashedPassword);
        return hashedPassword;
    } catch (error) {
        console.error('Error hashing password:', error);
    }
}
export default new PasswordRepository();