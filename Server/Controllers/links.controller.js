import controller from "./controller.js";
import linksService from '../Services/links.services.js';
class linksController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new linksController(linksService);