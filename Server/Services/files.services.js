import Service from "./service.js";
import FilesRepository from '../Repositories/files.repository.js'
class FilesService extends Service {
    constructor(repository) {
        super(repository);
    }
    async getAllGeneral() {
        try {
            return  this.repository.getAllGeneral();
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default new FilesService(FilesRepository);