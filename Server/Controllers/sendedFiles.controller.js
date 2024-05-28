import Controller from "./controller.js";
import SendedFilesService from '../Services/sendedFiles.services.js';
class SendedFilesController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new SendedFilesController(SendedFilesService);