import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import reposiroty from './repository.js'

class ArticlesRepository extends reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const connection = await Connect();
        const createArticlesQuery = `INSERT INTO articles (title, body, ward_id)
        VALUES ('${data.title}', '${data.body}', '${data.ward_id}')`;
        const [result] = await connection.query(createArticlesQuery)
        if (result.insertId > 0) {
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const getAllArticlesQuery = `SELECT * FROM articles`;
        const [result] = await connection.query(getAllArticlesQuery);
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const getArticlesQuery = `SELECT * FROM articles where id = ${id}`
        const [result] = await connection.query(getArticlesQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }

    async update(data) {
        const connection = await Connect();
        const updateArticlesQuery = `UPDATE articles SET ? WHERE id = ?`;
        const [result] = await connection.query(updateArticlesQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const deleteArticlesQuery = `DELETE FROM articles where id = ${id}`
        const [result] = await connection.query(deleteArticlesQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
 
}
export default new ArticlesRepository();