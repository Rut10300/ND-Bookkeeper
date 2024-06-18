import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'
class ArticlesRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO articles (title, save_path) VALUES ('${data.title}', '${data.save_path}')`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM articles`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT * FROM articles where id = ${id}`
       return await super.getById(query);
    }
    async update(data) {
        const query = `UPDATE articles SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM articles where id = ${id}`;
        return await super.delete(query);
    }
 
}
export default new ArticlesRepository();