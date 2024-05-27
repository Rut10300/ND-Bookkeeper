import controller from "./controller.js";
import registeredCustomerdService from '../Services/registeredCustomers.service.js';
import passwordsServices from "../Services/passwords.services.js";
import newCustomerdService from "../Services/newCustomers.services.js"
import bcrypt from 'bcrypt';
import fs from 'fs';

class registerCustomersController extends controller {
    constructor(service) {
        super(service);
    }
    async getByEmail(req, res, next) {
        const email = req.params.email;
        try {
            const result = await this.service.getByEmail(email);
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                res.status(200).send(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async create(req, res, next) {
        try {
            const result = await this.service.create(req.body);
            if (result.insertId != -1) {
                const insertId = await result.insertId;
                const hashPassword = await hashPasswordWithUserId(req.body.password);
                const savePasswordeResponse = await passwordsServices.create({ id: insertId, password: hashPassword })
                if (!savePasswordeResponse.hasError) {
                    const getNewCustomerIdByEmail = await newCustomerdService.getByEmail(req.body.email);
                    const deleteFromNewCustomersTable = await newCustomerdService.delete(getNewCustomerIdByEmail.data[0].id);
                    if (!deleteFromNewCustomersTable.hasError) {
                        createNewFileForNewCustomer(insertId);
                        return res.status(200).send(`${insertId}`);
                    }
                } else {
                    return res.status(404).send('failed to add');
                }
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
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
    });
}

export default new registerCustomersController(registeredCustomerdService);