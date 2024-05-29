import PasswordsService from '../Services/passwords.services.js';
import RegisteredCustomersService from "../Services/registeredCustomers.service.js";
import NewCustomersService from "../Services/newCustomers.services.js"
import AccountManagementServices from '../Services/accountManagement.services.js';

class AccountManagementController {
    constructor(service) {
        this.service = service;
    }
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await AccountManagementServices.login(email, password);
            if (result == '404') {
                return res.status(404).send('Error');
            }
            else {
                return res.status(200).json(result);
            }
        } catch (error) {
            return res.status(500).send("Error");
        }
    }
    async signup(req, res, next) {
        try {
            const email = req.body.email;
            const result = await AccountManagementServices.signup(email);
            if (result =='404') {
                return res.status(404).end("no email");
            }
            else {
                return res.status(200).json(result);
            };
        }
        catch (error) {
            return res.status(500).send("Error");
        }
    }
    async newCustomerLogin(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await AccountManagementServices.newCustomerLogin(email, password);
            if (result=='404') {
                return res.status(404).send("Incorrect username or password");
            }
            if (result=='304') {
                return res.status(304).send('not valid');
            }
            else {
                return res.status(200).json(result);
            } // OK status with user data
        } catch (err) {
            return res.status(500).send("An error occurred. Please try again later"); // Internal Server Error status
        }
    }
}


export default new AccountManagementController(AccountManagementServices);
