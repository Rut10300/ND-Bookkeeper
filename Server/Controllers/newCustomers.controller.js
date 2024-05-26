import controller from "./controller.js";
import newCustomersService from '../Services/newCustomers.services.js'
class newCustomersController extends controller {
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
}

export default new newCustomersController(newCustomersService);