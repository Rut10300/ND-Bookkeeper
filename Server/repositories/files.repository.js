import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class FilesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createFilesQuery = 
        `INSERT INTO  files (name, save_path, is_general)
        VALUES ('${data.name}', '${data.save_path}', '${data.is_general}')`;
        console.log(createFilesQuery);
        const [result] = await connection.query(createFilesQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllFilesQuery = `SELECT * FROM  files`;
        const [result] = await connection.query(getAllFilesQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getFilesQuery = `SELECT * FROM  files where id = ${id}`
        console.log('getFilesQuery', getFilesQuery);
        const [result] = await connection.query(getFilesQuery)
        if (result.length != 0) {
            console.log('secseed');
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateFilesQuery = `UPDATE  files SET ? WHERE id = ?`;
        const [result] = await connection.query(updateFilesQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteFilesQuery = `DELETE FROM files where id = ${id}`
        const [result] = await connection.query(deleteFilesQuery);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAllGeneral() {
        const connection = await Connect();
        const getAllFilesQuery = `SELECT * FROM  files where is_general=1`;
        const [result] = await connection.query(getAllFilesQuery);
        return await prepareResult(false, 0, 0, result);
    }
}
export default new FilesRepository();