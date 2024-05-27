import controller from "./controller.js";
import wardsService from '../Services/wards.services.js';
class wardsController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new wardsController(wardsService);