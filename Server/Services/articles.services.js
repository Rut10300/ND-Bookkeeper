import service from "./service.js";
import articlesRepository from '../repositories/articles.repository.js'
class articlesService extends service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new articlesService(articlesRepository);