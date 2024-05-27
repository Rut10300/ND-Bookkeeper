import service from "./service.js";
import sendedFilesRepository from '../repositories/sendedFiles.repository.js'
class sendedFilesService extends service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new sendedFilesService(sendedFilesRepository);