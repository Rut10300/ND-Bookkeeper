import controller from "./controller.js";
import passwordsService from '../Services/passwords.services.js';
class passwordsController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new passwordsController(passwordsService);