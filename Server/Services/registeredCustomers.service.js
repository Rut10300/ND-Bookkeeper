import Service from "./service.js";
import RegisteredCustomerRepository from '../Repositories/registeredCustomers.repository.js'
import NewCustomersRepository from '../Repositories/newCustomers.repository.js'
import PasswordsRepository from '../Repositories/passwords.repository.js';
import bcrypt from 'bcrypt';
import fs from 'fs'
import { log } from "console";
class RegisteredCustomersService extends Service {
    constructor(repository) {
        super(repository);
    }
    async create(data) {
        try {
            return RegisteredCustomerRepository.create(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getAll() {
        try {
            
           return RegisteredCustomerRepository.getAll();
            
        }
        catch (err) {
            console.log(err);
        }
    }

    
    async getById(id) {
        try {
            return RegisteredCustomerRepository.getById(id);
        }
        catch (err) {
            return console.log(err);
        }
    }
  
    async update(data) {
        try {
            return RegisteredCustomerRepository.update(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async delete(id) {
        try {
            return RegisteredCustomerRepository.delete(id);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getByEmail(email) {
        try {
            return RegisteredCustomerRepository.getByEmail(email);
        }
        catch (err) {
            console.log(err);
        }
    }
    async create(data) {
        console.log("lo");
        const result = await RegisteredCustomerRepository.create(data);
        if (result.insertId != -1) {
            const insertId = await result.insertId;
            const hashPassword = await hashPasswordWithUserId(data.password);
            const savePasswordeResponse = await PasswordsRepository.create({ id: insertId, password: hashPassword })
            if (!savePasswordeResponse.hasError) {
                const getNewCustomerIdByEmail = await NewCustomersRepository.getByEmail(data.email);
                console.log(getNewCustomerIdByEmail.data[0] + 'getNwCustomer');
                const deleteFromNewCustomersTable = await NewCustomersRepository.delete(getNewCustomerIdByEmail.data[0].id);
                if (!deleteFromNewCustomersTable.hasError) {
                    createNewFileForNewCustomer(insertId);
                    return insertId;
                }
            } else {
                return '404';
            }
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

async function createNewFileForNewCustomer(insertId) {
    const newFolderPath = `../../../FilesDB/${insertId}`;

    fs.mkdir(newFolderPath, { recursive: true }, (err) => {
        if (err) {
            if (err.code === 'EEXIST') {
                console.error('התיקיה כבר קיימת:', newFolderPath);
            } else {
                console.error('שגיאה ביצירת תיקיה:', err);
            }
            return;
        }

        console.log('התיקיה נוצרה בהצלחה:', newFolderPath);
        return;
    });
}
export default new RegisteredCustomersService();
