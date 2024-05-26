import controller from "./controller.js";
import passwordsService from '../Services/passwords.services.js';
import registeredCustomersService from "../Services/registeredCustomers.service.js";
class passwordsController extends controller {
    constructor(service) {
        super(service);
    }
    // async checkPassword(req, res, next) {
    //     try {
    //         const { email, password } = req.body;
    //         console.log('controller' + email + password);
    //         const resultGetCustomerByEmail = await registeredCustomersService.getByEmail(email);
    //         console.log('after get customer by email: ' + resultGetCustomerByEmail);
    //         if (resultGetCustomerByEmail.hasError || resultGetCustomerByEmail.data == null) {
    //             console.log('ho no i am hear');
    //             res.status(404).send('Error');
    //         }
    //         const checkPassword = await passwordsService.getByIdAndPassword(resultGetCustomerByEmail.data[0].id, password);
    //         console.log('after get by id and password'+checkPassword);
    //         if (checkPassword.data[0] == null) {
    //             return res.status(404).send("Incorrect username or password");
    //         }
    //         console.log('yayyyyyyy');
    //         return res.status(200).json(resultGetCustomerByEmail.data)
    //     } catch (error) {
    //         res.status(500).send('Internal Server Error');
    //     }
    // }
}

export default new passwordsController(passwordsService);