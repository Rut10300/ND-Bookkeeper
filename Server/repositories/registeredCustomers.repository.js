import { Connect, prepareResult } from '../Services/globalDBFunctions.js'
import reposiroty from './repository.js'

class registeredCustomerRepository extends reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        console.log('repos');
        const connection = await Connect();
        const createCustomerQuery = `INSERT INTO registered_customers (nickname, first_name, last_name,email,phone,cellphone, city,street,building_number,entity,entity_number) VALUES ('${data.nickname}', '${data.first_name}','${data.last_name}', '${data.email}','${data.phone}','${data.cellphone}','${data.city}','${data.street}','${data.building_number}', '${data.entity}','${data.entity_number}')`;
        console.log(createCustomerQuery);
        const [result] = await connection.query(createCustomerQuery)
        if (result.insertId > 0) {
            console.log('seccseed');
            return prepareResult(false, 0, result.insertId)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getAll() {
        const connection = await Connect();
        const createCustomerQuery = `SELECT * FROM registered_customers`;
        const [result] = await connection.query(createCustomerQuery);
        console.log("pop");
        return await prepareResult(false, 0, 0, result);
    }
    async getById(id) {
        const connection = await Connect();
        const createCustomerQuery = `SELECT * FROM registered_customers where id = ${id}`
        const [result] = await connection.query(createCustomerQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async getByEmail(email) {
        const connection = await Connect();
        console.log('getByEmail repository');
        const createCustomerQuery = `SELECT * FROM registered_customers where email = "${email}"`
        const [result] = await connection.query(createCustomerQuery);
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async update(data) {
        const connection = await Connect();
        const createCustomerQuery = `UPDATE registered_customers SET ? WHERE id = ?`;
        const [result] = await connection.query(createCustomerQuery, [data, data.id])
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
    async delete(id) {
        const connection = await Connect();
        const createCustomerQuery = `DELETE FROM registered_customers where id = ${id}`
        const [result] = await connection.query(createCustomerQuery);
        console.log(result);
        if (result.affectedRows > 0) {
            return prepareResult(false, result.affectedRows, 0)
        }
        else {
            return prepareResult(true, 0, 0);
        }
    }
}
export default new registeredCustomerRepository();