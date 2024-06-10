import Controller from "./controller.js";
import MessagesService from '../Services/messages.services.js';
class MessagesController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new MessagesController(MessagesService);