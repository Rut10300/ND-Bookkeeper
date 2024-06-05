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
    async update(data) {
        const hushPass=await hashPasswordWithUserId(data.password)
        try {
            return this.repository.update({id:data.id,password:hushPass});
        }
        catch (err) {
            console.log(err);
        }
    }
}

async function hashPasswordWithUserId(password) {
    const saltRounds = 10;
    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        console.log('Hashed password:', hashedPassword);
        return hashedPassword;
    } catch (error) {
        console.error('Error hashing password:', error);
    }
}
export default new PasswordsService(PasswordsRepository);