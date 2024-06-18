import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class FilesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO  files (name, save_path, is_general) VALUES ('${data.name}', '${data.save_path}', '${data.is_general}')`;
        return await super.create(query)
    }
    async getAll() {
        const query = `SELECT * FROM  files`;
        return await super.getAll(query)
    }
    async getById(id) {
        const query = `SELECT * FROM  files where id = ${id}`
       return await super.getById(query)
    }
    async update(data) {
        const query = `UPDATE  files SET ? WHERE id = ?`;
       return await super.update(query,data);
    }
    async delete(id) {
        const query = `DELETE FROM files where id = ${id}`;
        return await super.delete(query);
    }
    async getAllGeneral() {
        const connection = await Connect();
        const getAllFilesQuery = `SELECT * FROM  files where is_general=1`;
        const [result] = await connection.query(getAllFilesQuery);
        return await prepareResult(false, 0, 0, result);
    }
}
export default new FilesRepository();