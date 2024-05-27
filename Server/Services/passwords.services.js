import service from "./service.js";
import passwordsRepository from '../repositories/passwords.repository.js'
class passwordsService extends service {
    constructor(repository) {
        super(repository);
    }
    async getByIdAndPassword(id, password) {
        try {
            console.log('password services');
            return this.repository.getByIdAndPassword(id, password);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default new passwordsService(passwordsRepository);