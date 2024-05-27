import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import reposiroty from './repository.js'

class WardsRepository extends reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createWardsQuery = `INSERT INTO wards (name)
        VALUES ('${data.name}')`;
        const [result] = await connection.query(createWardsQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllWardsQuery = `SELECT * FROM wards`;
        const [result] = await connection.query(getAllWardsQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getWardsQuery = `SELECT * FROM wards where id = ${id}`
        const [result] = await connection.query(getWardsQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateWardsQuery = `UPDATE wards SET ? WHERE id = ?`;
        const [result] = await connection.query(updateWardsQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteWardsQuery = `DELETE FROM wards where id = ${id}`
        const [result] = await connection.query(deleteWardsQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
 
}
export default new WardsRepository();