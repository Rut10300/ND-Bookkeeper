import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class TemporaryPasswordsRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const email = data.email;
        const temporary_password = data.temporary_password ? `'${data.temporary_password}'` : null;
        var formattedDate = null;
        if (data.paswword_creation_date) {
            const parsedDate = new Date(data.paswword_creation_date);
            const timeZoneOffset = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
            const adjustedDate = new Date(parsedDate.getTime() + timeZoneOffset);
            formattedDate = adjustedDate ? `'${adjustedDate.toISOString().slice(0, 19)}'` : `'${parsedDate.toISOString().slice(0, 19)}'`;
        }

        const query = `INSERT INTO temporary_passwords (email,temporary_password,paswword_creation_date) VALUES ('${email}',${temporary_password},${formattedDate})`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM temporary_passwords`
        return await super.getAll(query);

    }
    async getById(id) {
        const query = `SELECT * FROM temporary_passwords where id = "${id}"`
        return await super.getById(query);
    }
    async update(data) {
        const query = `UPDATE temporary_passwords SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM temporary_passwords where id = ${id}`
        return await super.delete(query)
    }
    async getByEmail(email) {
        const query = `SELECT * FROM temporary_passwords where email = "${email}"`;
        return await super.getByEmail(query);
    }
    async getByEmailAndPassword(email, password) {
        const connection = await Connect();
        const query = `SELECT * FROM temporary_passwords where email = "${email}" and temporary_password = "${password}"`;
        const [result] = await connection.query(createNewCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new TemporaryPasswordsRepository();