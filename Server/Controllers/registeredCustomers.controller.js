import controller from "./controller.js";
import registeredCustomerdService from '../Services/registeredCustomers.service.js';
class registerCustomersController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new registerCustomersController(registeredCustomerdService);