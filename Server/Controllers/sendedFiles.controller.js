import controller from "./controller.js";
import sendedFilesService from '../Services/sendedFiles.services.js';
class sendedFilesController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new sendedFilesController(sendedFilesService);