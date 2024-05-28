import Service from "./service.js";
import ArticlesRepository from '../Repositories/articles.repository.js'
class ArticlesService extends Service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new ArticlesService(ArticlesRepository);