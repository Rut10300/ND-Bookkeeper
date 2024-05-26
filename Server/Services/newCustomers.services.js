import service from "./service.js";
import newCustomersRepository from '../repositories/newCustomers.repository.js'
class newCustomersService extends service {
    constructor(repository) {
        super(repository);
    }
    async getByEmail(email) {
        try {
            console.log('customer service');
            return  this.repository.getByEmail(email);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getByEmailAndPassword(email, password) {
        try {
            console.log('password services');
            return this.repository.getByEmailAndPassword(email, password);
        }
        catch (err) {
            console.log(err);
        }
    }

}
export default new newCustomersService(newCustomersRepository);