import service from "./service.js";
import linksRepository from '../repositories/links.repository.js'
class linksService extends service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new linksService(linksRepository);