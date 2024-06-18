import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class LinksRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query= `INSERT INTO links (name,path) VALUES ('${data.name}', '${data.path}')`;
        return await super.create(query);
    }
    async getAll() {
        const query= `SELECT * FROM links`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query= `SELECT * FROM links where id = ${id}`;
        return await super.getById(query);
    }
    async update(data) {
        const query = `UPDATE links SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query= `DELETE FROM links where id = ${id}`;
        return await super.delete(query);
    }
 
}
export default new LinksRepository();