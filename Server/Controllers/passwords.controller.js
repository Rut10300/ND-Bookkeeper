import Controller from "./controller.js";
import PasswordsService from '../Services/passwords.services.js';
class PasswordsController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new PasswordsController(PasswordsService);