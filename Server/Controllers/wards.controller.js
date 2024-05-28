import Controller from "./controller.js";
import WardsService from '../Services/wards.services.js';
class WardsController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new WardsController(WardsService);