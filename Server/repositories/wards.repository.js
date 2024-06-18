import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class WardsRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO wards (name) VALUES ('${data.name}')`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM wards`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT * FROM wards where id = ${id}`
        return await super.getById(query);
    }

    async update(data) {
        const query = `UPDATE wards SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM wards where id = ${id}`
        return await super.delete(query);
    }
}
export default new WardsRepository();