import Service from "./service.js";
import SendedFilesRepository from '../Repositories/sendedFiles.repository.js'
class SendedFilesService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getByToId(to_id) {
        try {
            return this.repository.getByToId(to_id);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default new SendedFilesService(SendedFilesRepository);