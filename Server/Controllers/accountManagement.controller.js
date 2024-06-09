
import AccountManagementServices from '../Services/accountManagement.services.js';
import TemporaryPasswordsServices from '../Services/temporaryPasswords.services.js';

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
            const result = await AccountManagementServices.checkTemporaryPassword(email, password);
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
    async forgotPassword(req, res, next) {
        try {
            const email = req.params.email;
            const result = await AccountManagementServices.forgotPassword(email);
            if (!result.hasError) {
                return res.status(200).send(`${result}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }
    }
    async checkTemporaryPassword(req, res, next) {
        const email = req.body.email;
        const password = req.body.password;

        try {
            const result = await AccountManagementServices.checkTemporaryPassword(email,password);
            if(result=="304"){
                return res.status(304).send('Error');

            }
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                const d=await result;
                const result2 = await TemporaryPasswordsServices.delete(d.id);

                return res.status(200).json(d);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
}


export default new AccountManagementController(AccountManagementServices);
