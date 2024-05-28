import Service from "./service.js";
import SendedFilesRepository from '../Repositories/sendedFiles.repository.js'
class SendedFilesService extends Service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new SendedFilesService(SendedFilesRepository);