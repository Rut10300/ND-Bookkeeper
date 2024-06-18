import { get } from 'mongoose';
import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class SendedFilesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO sended_files (from_id, to_id, message, file_id, signed) VALUES ('${data.from_id}', '${data.to_id}', '${data.message}', '${data.file_id}', '${data.signed}')`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM sended_files`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT * FROM sended_files where id = ${id}`
        return await super.getById(query);

    }
    async update(data) {
        const query = `UPDATE sended_files SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM sended_files where id = ${id}`
        return await super.delete(query);
    }
    async getByToId(to_id) {
        const connection = await Connect();
        const getSendedFilesQuery = `SELECT * FROM sended_files where to_id = ${to_id}`
        const [result] = await connection.query(getSendedFilesQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new SendedFilesRepository();