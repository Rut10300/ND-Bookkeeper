import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class PasswordRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO passwords (id,password) VALUES(${data.id},"${data.password}")`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM passwords`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT * FROM passwords where id = ${id}`
        return await super.getById(query);
    }
    async update(data) {
        const query = `UPDATE passwords SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM passwords where id = ${id}`
        return await super.delete(query)
    }
    async getByIdAndPassword(id, password) {
        var connection = await Connect();
        const createPasswordsQuery = `select * from passwords where id = ${id} and password =${password}`;
        const [result] = await connection.query(createPasswordsQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }

    }
}

export default new PasswordRepository();