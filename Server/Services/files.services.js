import service from "./service.js";
import filesRepository from '../repositories/files.repository.js'
class filesService extends service {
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
export default new filesService(filesRepository);