import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import Reposiroty from './repository.js'
//import { format } from 'date-fns';
import moment from 'moment';


class MessagesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createMessagesQuery = `INSERT INTO messages (from_email,body,sent_time,is_read,from_name) VALUES ('${data.from_email}', '${data.body}', '${data.sent_time}', '${data.is_read}', '${data.from_name}')`;
        console.log('create ');
        console.log(createMessagesQuery);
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
        const getAllMessagesQuery = `SELECT id,
        from_email, body, is_read, from_name,
        sent_time,
        CASE WHEN sent_time >= CURDATE() THEN
          DATE_FORMAT(sent_time, '%H:%i')
        ELSE
          DATE_FORMAT(sent_time, '%d/%m')
        END AS formatted_time
      FROM messages
      ORDER BY sent_time DESC;
;
      `;
        const [result] = await connection.query(getAllMessagesQuery);
        return prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getMessageQuery = `SELECT id,
        from_email, body, is_read, from_name,
        sent_time,
        CASE WHEN sent_time >= CURDATE() THEN
          DATE_FORMAT(sent_time, '%H:%i')
        ELSE
          DATE_FORMAT(sent_time, '%d/%m')
        END AS formatted_time
      FROM messages where id = ${id}`
        const [result] = await connection.query(getMessageQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async getAllUnreadMessagesFromTheLastDay() {
        const connection = await Connect();
        const getMessageQuery = `SELECT *
        FROM messages
        WHERE sent_time >= DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY)
        AND is_read = 0;        
         `
        const [result] = await connection.query(getMessageQuery)
        console.log(result);
        return prepareResult(false, 0, 0, result)

    }
    async update(data) {
        const originalTimestamp = data.sent_time;
        const originalDate = moment(originalTimestamp);
        const newFormattedString = originalDate.format('YYYY-MM-DD HH:mm:ss');
        const dataNew = {
            id: data.id,
            from_email: data.from_email,
            body: data.body,
            sent_time: newFormattedString,
            is_read: data.is_read,
            from_name: data.from_name
        }
        const connection = await Connect();
        const updateMessageQuery = `UPDATE messages SET ? WHERE id = ?`;
        const [result] = await connection.query(updateMessageQuery, [dataNew, dataNew.id])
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