import { Connect, prepareResult } from '../globalDBFunctions.js'

class Reposiroty {
    constructor() {
        this.connection = Connect();
    }
    async create(query) {
        const connection = await Connect();
        const [result] = await connection.query(query);
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll(query) {
        const connection = await Connect();
        const [result] = await connection.query(query);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(query) {
        const connection = await Connect();
        const [result] = await connection.query(query);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmail(query) {
        const connection = await Connect();
        const [result] = await connection.query(query);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async update(query,data) {
        const connection = await Connect();
        const [result] = await connection.query(query, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }    }
    async delete(query) {
        const connection = await Connect();
        const [result] = await connection.query(query);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default Reposiroty;