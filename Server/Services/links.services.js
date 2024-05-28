import Service from "./service.js";
import LinksRepository from '../Repositories/links.repository.js'
class LinksService extends Service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new LinksService(LinksRepository);