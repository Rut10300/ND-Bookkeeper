import Service from "./service.js";
import TemporaryPasswordsRepository from '../Repositories/temporaryPasswords.repository.js'
class TemporaryPasswordsService extends Service {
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
export default new TemporaryPasswordsService(TemporaryPasswordsRepository);