import { Connect, prepareResult } from '../globalDBFunctions.js'
import Reposiroty from './repository.js'

class RegisteredCustomerRepository extends Reposiroty {
    constructor() {
        super()
        this.connection = Connect();
    }
    async create(data) {
        const query = `INSERT INTO registered_customers (nickname, first_name, last_name,email,phone,cellphone, city,street,building_number,entity,entity_number) VALUES ('${data.nickname}', '${data.first_name}','${data.last_name}', '${data.email}','${data.phone}','${data.cellphone}','${data.city}','${data.street}','${data.building_number}', '${data.entity}','${data.entity_number}')`;
        return await super.create(query);
    }
    async getAll() {
        const query = `SELECT * FROM registered_customers`;
        return await super.getAll(query);
    }
    async getById(id) {
        const query = `SELECT * FROM registered_customers where id = ${id}`;
        return await super.getById(query);
    }
    async getByEmail(email) {
        const query = `SELECT * FROM registered_customers where email = "${email}"`;
        return await super.getByEmail(query);
    }
    async update(data) {
        const query = `UPDATE registered_customers SET ? WHERE id = ?`;
        return await super.update(query, data);
    }
    async delete(id) {
        const query = `DELETE FROM registered_customers where id = ${id}`
        return await super.delete(query);
    }
}
export default new RegisteredCustomerRepository();