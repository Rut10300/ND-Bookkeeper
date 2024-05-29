import Service from "./service.js";
import PasswordsRepository from '../Repositories/passwords.repository.js'
class PasswordsService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getByIdAndPassword(id, password) {
        try {
            return this.repository.getByIdAndPassword(id, password);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default new PasswordsService(PasswordsRepository);