import { get } from 'mongoose';
import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class SendedFilesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        console.log(data);
        const connection = await Connect();
        const createSendedFilesQuery = `INSERT INTO sended_files (from_id, to_id, message, file_id, signed)
        VALUES ('${data.from_id}', '${data.to_id}', '${data.message}', '${data.file_id}', '${data.signed}')`;
        console.log(createSendedFilesQuery);
        const [result] = await connection.query(createSendedFilesQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllSendedFilesQuery = `SELECT * FROM sended_files`;
        const [result] = await connection.query(getAllSendedFilesQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getSendedFilesQuery = `SELECT * FROM sended_files where id = ${id}`
        const [result] = await connection.query(getSendedFilesQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateSendedFilesQuery = `UPDATE sended_files SET ? WHERE id = ?`;
        const [result] = await connection.query(updateSendedFilesQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteSendedFilesQuery = `DELETE FROM sended_files where id = ${id}`
        const [result] = await connection.query(deleteSendedFilesQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }


    async getByToId(to_id) {
        const connection = await Connect();
        const getSendedFilesQuery = `SELECT * FROM sended_files where to_id = ${to_id}`
        console.log('repopopop');
        console.log(getSendedFilesQuery); 
        const [result] = await connection.query(getSendedFilesQuery)
        console.log(result);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new SendedFilesRepository();