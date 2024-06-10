import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'

class MessagesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createMessagesQuery = `INSERT INTO messages (from_email,body,sent_time,is_read,from_name) VALUES ('${data.from_email}', '${data.body}', '${data.sent_time}', '${data.is_read}', '${data.from_name}')`;
        const [result] = await connection.query(createMessagesQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllMessagesQuery = `SELECT * FROM messages`;
        const [result] = await connection.query(getAllMessagesQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getMessageQuery = `SELECT * FROM messages where id = ${id}`
        const [result] = await connection.query(getMessageQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateMessageQuery = `UPDATE messages SET ? WHERE id = ?`;
        const [result] = await connection.query(updateMessageQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, data.id)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteMassegeQuery = `DELETE FROM messages where id = ${id}`
        const [result] = await connection.query(deleteMassegeQuery);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
 
}
export default new MessagesRepository();