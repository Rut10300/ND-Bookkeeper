import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'
//import { format } from 'date-fns';
import moment from 'moment';

class MessagesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO messages (from_email,body,sent_time,is_read,from_name) VALUES ('${data.from_email}', '${data.body}', '${data.sent_time}', '${data.is_read}', '${data.from_name}')`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT id,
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
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT id,
        from_email, body, is_read, from_name,
        sent_time,
        CASE WHEN sent_time >= CURDATE() THEN
          DATE_FORMAT(sent_time, '%H:%i')
        ELSE
          DATE_FORMAT(sent_time, '%d/%m')
        END AS formatted_time
      FROM messages where id = ${id}`;
        return await super.getById(query);
    }
    async getAllUnreadMessagesFromTheLastDay() {
        const query = `SELECT *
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
        const goodFormatData = {
            id: data.id,
            from_email: data.from_email,
            body: data.body,
            sent_time: newFormattedString,
            is_read: data.is_read,
            from_name: data.from_name
        }
        const query = `UPDATE messages SET ? WHERE id = ?`;
        return await super.update(query,goodFormatData);
    }
    async delete(id) {
        const query = `DELETE FROM messages where id = ${id}`
        return await super.delete(query)
    }

}
export default new MessagesRepository();