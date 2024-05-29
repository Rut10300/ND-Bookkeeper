import Controller from "./controller.js";
import RegisteredCustomerdService from '../Services/registeredCustomers.service.js'
import PasswordsServices from "../Services/passwords.services.js";
import NewCustomerdService from "../Services/newCustomers.services.js"
import bcrypt from 'bcrypt';
import fs from 'fs';

class RegisterCustomersController extends Controller {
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
                return res.status(200).json(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async create(req, res, next) {
        try {
            const data = req.body;
            const result = await RegisteredCustomerdService.create(data);
            console.log(result);
           if (result == '404') {
                return res.status(404).send('failed to add');
            } else {
                return res.status(200).json(result);
            }
        }
        catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }

}
export default new RegisterCustomersController(RegisteredCustomerdService);