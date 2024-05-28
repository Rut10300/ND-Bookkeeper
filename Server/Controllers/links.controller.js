import Controller from "./controller.js";
import LinksService from '../Services/links.services.js';
class LinksController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new LinksController(LinksService);