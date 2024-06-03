import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class LinksRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createLinksQuery = `INSERT INTO links (name,path)
        VALUES ('${data.name}', '${data.path}')`;
        const [result] = await connection.query(createLinksQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllLinksQuery = `SELECT * FROM links`;
        const [result] = await connection.query(getAllLinksQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getLinksQuery = `SELECT * FROM links where id = ${id}`
        const [result] = await connection.query(getLinksQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        console.log("hi");
        const connection = await Connect();
        const updateLinksQuery = `UPDATE links SET ? WHERE id = ?`;
        const [result] = await connection.query(updateLinksQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, data.id)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteLinksQuery = `DELETE FROM links where id = ${id}`
        const [result] = await connection.query(deleteLinksQuery);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
 
}
export default new LinksRepository();