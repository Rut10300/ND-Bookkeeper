import Service from "./service.js";
import RegisteredCustomerRepository from '../Repositories/registeredCustomers.repository.js'
import TemporaryPasswordsRepository from '../Repositories/temporaryPasswords.repository.js'
import PasswordsRepository from '../Repositories/passwords.repository.js';
import bcrypt from 'bcrypt';
import fs from 'fs'
import { log } from "console";
class RegisteredCustomersService extends Service {
    constructor(repository) {
        super(repository);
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
        const result = await RegisteredCustomerRepository.create(data);
        if (result.insertId != -1) {
            const insertId = result.insertId;
            const hashPassword = await bcrypt.hash(data.password, 10)
            const savePasswordeResponse = await PasswordsRepository.create({ id: insertId, password: hashPassword })
            if (!savePasswordeResponse.hasError) {
                const getNewCustomerIdByEmail = await TemporaryPasswordsRepository.getByEmail(data.email);
                console.log(getNewCustomerIdByEmail.data[0] + 'getNwCustomer');
                const deleteFromTemporaryPasswordsTable = await TemporaryPasswordsRepository.delete(getNewCustomerIdByEmail.data[0].id);
                if (!deleteFromTemporaryPasswordsTable.hasError) {
                    createNewFileForNewCustomer(insertId);
                    return insertId;
                }
            } else {
                return '404';
            }
        }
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
