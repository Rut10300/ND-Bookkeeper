import Service from "./service.js";
import NewCustomersRepository from '../Repositories/newCustomers.repository.js'
class NewCustomersService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getByEmail(email) {
        try {
            return  this.repository.getByEmail(email);
        }
        catch (err) {
            console.log(err);
        }
    }
    // async getByEmailAndPassword(email, password) {
    //     try {
    //         return this.repository.getByEmailAndPassword(email, password);
    //     }
    //     catch (err) {
    //         console.log(err);
    //     }
    // }

}
export default new NewCustomersService(NewCustomersRepository);