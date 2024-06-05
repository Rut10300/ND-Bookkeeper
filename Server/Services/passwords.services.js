import Service from "./service.js";
import PasswordsRepository from '../Repositories/passwords.repository.js'
import bcrypt from 'bcrypt';

class PasswordsService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getById(id, password) {
        try {
            console.log(password + ' password');
            const result = this.repository.getById(id);
            const isPasswordOk = await bcrypt.compare(password, result.data[0].password);
            console.log('isPasswordOk', isPasswordOk);
            if (!isPasswordOk) {
                return '403';
            }
            else {
                return result;
            }
        }
        catch (err) {
            return console.log(err);
        }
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